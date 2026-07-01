import { ofetch } from 'ofetch';
import type { FetchError } from 'ofetch';
import { createTokenManager, type TokenManager } from './tokenManager';
import { TOKEN_RENEW_BEFORE_EXPIRY_S } from '../const';

/**
 * Connection configuration for the JTL-Wawi ERP Cloud GraphQL API.
 *
 * @see https://developer.jtl-software.com/guides/cloud-apps/using-platform-apis
 */
export interface JtlClientConfig {
  /** GraphQL endpoint, e.g. `https://api.jtl-cloud.com/erp/v2/graphql`. */
  graphqlUrl: string;
  /** OAuth2 token endpoint (client-credentials grant). */
  tokenUrl: string;
  clientId: string;
  clientSecret: string;
  /** Merchant tenant id — sent as the `X-Tenant-ID` header on every request. */
  tenantId: string;
  /** Optional OAuth2 scope. */
  scope?: string;
  /** Request timeout in ms. @default 15000 */
  timeout?: number;
  /** Max retries for transient (429/5xx) failures. @default 2 */
  maxRetries?: number;
}

/** Result of a connectivity probe. Discriminated on `ok`. */
export type JtlConnectionStatus = { ok: true } | { ok: false; configured: boolean; error: string };

/** Shape of every JTL GraphQL response — errors live in the body, not the status. */
interface GraphQLResponse<T> {
  data: T | null;
  errors?: Array<{ message: string; path?: string[]; extensions?: { code?: string } }>;
}

/**
 * An authenticated entry point to the JTL ERP GraphQL API. Created once per
 * request via {@link createJtlClient} / `useJtlClient`.
 */
export interface JtlClient {
  /** Whether client id / secret / tenant are present. When false, {@link JtlClient.request} throws. */
  readonly configured: boolean;
  /**
   * Execute a typed GraphQL operation. Resolves to the `data` payload; throws on
   * transport errors (after retries) and on GraphQL `errors` in the body.
   */
  request: <T>(document: string, variables?: Record<string, unknown>, operationName?: string) => Promise<T>;
  /**
   * Probe reachability + auth via a trivial `{ __typename }` query. Never throws
   * — safe as a connectivity smoke-test.
   */
  health: () => Promise<JtlConnectionStatus>;
}

const DEFAULT_TIMEOUT_MS = 15_000;
const DEFAULT_MAX_RETRIES = 2;
const RETRYABLE_STATUS = new Set([429, 500, 502, 503, 504]);

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Exponential backoff (1s, 2s, 4s …) with up to 25% jitter (best-practices). */
const backoffMs = (attempt: number): number => {
  const base = 2 ** (attempt - 1) * 1000;
  return base + Math.floor(base * 0.25 * Math.random());
};

const statusOf = (error: unknown): number | undefined =>
  (error as FetchError | undefined)?.statusCode ?? (error as { response?: { status?: number } } | undefined)?.response?.status;

const messageOf = (error: unknown): string => (error instanceof Error ? error.message : String(error));

/**
 * Create an authenticated client for the JTL ERP GraphQL API.
 *
 * Auth is OAuth2 client-credentials; the token is cached and auto-renewed by the
 * in-house {@link createTokenManager}, which also supports force-refresh on 401.
 * Prefer the auto-imported `useJtlClient(event)` inside handlers.
 */
export function createJtlClient(config: JtlClientConfig): JtlClient {
  const configured = Boolean(config.clientId && config.clientSecret && config.tenantId && config.graphqlUrl && config.tokenUrl);

  const tokens: TokenManager | null = configured
    ? createTokenManager({
        clientId: config.clientId,
        clientSecret: config.clientSecret,
        tokenUrl: config.tokenUrl,
        scope: config.scope,
        renewBeforeExpiryS: TOKEN_RENEW_BEFORE_EXPIRY_S,
      })
    : null;

  const maxRetries = config.maxRetries ?? DEFAULT_MAX_RETRIES;
  const timeout = config.timeout ?? DEFAULT_TIMEOUT_MS;

  const post = <T>(token: string, document: string, variables?: Record<string, unknown>, operationName?: string) =>
    ofetch<GraphQLResponse<T>>(config.graphqlUrl, {
      method: 'POST',
      timeout,
      retry: 0, // we handle retries explicitly for backoff + jitter + 401 refresh
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        'X-Tenant-ID': config.tenantId,
      },
      body: { operationName, query: document, variables },
    });

  const request = async <T>(document: string, variables?: Record<string, unknown>, operationName?: string): Promise<T> => {
    if (!tokens) {
      throw new Error('[jtl] client is not configured — set clientId, clientSecret and tenantId in the project config (laioutrrc.json apps[].config).');
    }

    let attempt = 0;
    let retriedAuth = false;

    for (;;) {
      const token = await tokens.get();
      try {
        const json = await post<T>(token, document, variables, operationName);
        // GraphQL signals failure in the body even on HTTP 200 — check both.
        if (json.errors?.length) {
          throw new Error(`[jtl] GraphQL error: ${json.errors.map((e) => e.message).join('; ')}`);
        }
        if (json.data == null) {
          throw new Error('[jtl] GraphQL response contained no data.');
        }
        return json.data;
      } catch (error) {
        const status = statusOf(error);
        // 401: drop the cached token, fetch a fresh one and retry once
        // (best-practices: retry once; a second 401 means bad credentials).
        if (status === 401 && !retriedAuth) {
          tokens.invalidate();
          retriedAuth = true;
          continue;
        }
        // 429 / 5xx: exponential backoff with jitter, bounded by maxRetries.
        if (status !== undefined && RETRYABLE_STATUS.has(status) && attempt < maxRetries) {
          attempt += 1;
          await sleep(backoffMs(attempt));
          continue;
        }
        throw error;
      }
    }
  };

  const health = async (): Promise<JtlConnectionStatus> => {
    if (!configured) {
      return { ok: false, configured: false, error: 'JTL client not configured (missing client id / secret / tenant).' };
    }
    try {
      await request<{ __typename: string }>('query JtlHealth { __typename }', {}, 'JtlHealth');
      return { ok: true };
    } catch (error) {
      return { ok: false, configured: true, error: messageOf(error) };
    }
  };

  return { configured, request, health };
}
