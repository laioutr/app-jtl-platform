import { ofetch } from 'ofetch';

/**
 * Minimal OAuth2 **client-credentials** token manager for the JTL Platform.
 *
 * Implements the JTL best-practices token handling without any extra SDK:
 * - caches the access token in memory and reuses it until shortly before `exp`
 *   (`renewBeforeExpiryS`, default 60 s — "refresh 60 seconds early"),
 * - de-duplicates concurrent refreshes (one in-flight request),
 * - exposes {@link TokenManager.invalidate} so a caller can force a refresh
 *   after a 401 (retry-once pattern).
 *
 * @see https://developer.jtl-software.com/guides/cloud-apps/using-platform-apis
 * @see https://developer.jtl-software.com/guides/cloud-apps/best-practices
 */
export interface TokenManagerConfig {
  /** OAuth2 token endpoint, e.g. `https://auth.jtl-cloud.com/oauth2/token`. */
  tokenUrl: string;
  clientId: string;
  clientSecret: string;
  /** Optional OAuth2 scope. */
  scope?: string;
  /** Refresh this many seconds before the token's `exp`. @default 60 */
  renewBeforeExpiryS?: number;
  /** Token request timeout in ms. @default 10000 */
  timeout?: number;
}

export interface TokenManager {
  /** Return a valid access token, fetching/refreshing only when needed. */
  get: () => Promise<string>;
  /** Drop the cached token so the next {@link TokenManager.get} refetches. */
  invalidate: () => void;
}

interface TokenResponse {
  access_token?: string;
  expires_in?: number;
  token_type?: string;
  error?: string;
  error_description?: string;
}

const DEFAULT_RENEW_BEFORE_S = 60;
const DEFAULT_TIMEOUT_MS = 10_000;
const FALLBACK_TTL_S = 300;

export function createTokenManager(config: TokenManagerConfig): TokenManager {
  const renewBeforeMs = (config.renewBeforeExpiryS ?? DEFAULT_RENEW_BEFORE_S) * 1000;
  let cached: { token: string; expiresAtMs: number } | null = null;
  let inflight: Promise<string> | null = null;

  const fetchToken = async (): Promise<string> => {
    const body = new URLSearchParams({ grant_type: 'client_credentials' });
    if (config.scope) body.set('scope', config.scope);
    const basic = Buffer.from(`${config.clientId}:${config.clientSecret}`).toString('base64');

    const res = await ofetch<TokenResponse>(config.tokenUrl, {
      method: 'POST',
      timeout: config.timeout ?? DEFAULT_TIMEOUT_MS,
      retry: 0,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${basic}`,
      },
      body: body.toString(),
    });

    if (!res.access_token) {
      const detail = res.error ? `: ${res.error}${res.error_description ? ` — ${res.error_description}` : ''}` : '';
      throw new Error(`[jtl] OAuth token request failed${detail}.`);
    }

    const ttlS = typeof res.expires_in === 'number' ? res.expires_in : jwtExpTtlSeconds(res.access_token) ?? FALLBACK_TTL_S;
    cached = { token: res.access_token, expiresAtMs: Date.now() + ttlS * 1000 };
    return res.access_token;
  };

  const get = (): Promise<string> => {
    if (cached && Date.now() < cached.expiresAtMs - renewBeforeMs) {
      return Promise.resolve(cached.token);
    }
    if (!inflight) {
      inflight = fetchToken().finally(() => {
        inflight = null;
      });
    }
    return inflight;
  };

  const invalidate = (): void => {
    cached = null;
    inflight = null;
  };

  return { get, invalidate };
}

/** Best-effort TTL from a JWT `exp` claim (seconds from now); undefined if unreadable. */
const jwtExpTtlSeconds = (token: string): number | undefined => {
  try {
    const payload = token.split('.')[1];
    if (!payload) return undefined;
    const json = Buffer.from(payload.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');
    const exp = (JSON.parse(json) as { exp?: number }).exp;
    if (typeof exp !== 'number') return undefined;
    return Math.max(0, exp - Math.floor(Date.now() / 1000));
  } catch {
    return undefined;
  }
};
