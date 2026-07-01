import { beforeEach, describe, expect, it, vi } from 'vitest';

// Mock `ofetch` (GraphQL transport) and the token manager so the client can be
// exercised without network access or real credentials.
const { fetchMock, tokenGet, tokenInvalidate, createTokenManagerMock } = vi.hoisted(() => {
  const fetchMock = vi.fn<(url: string, options: { method: string; headers: Record<string, string>; body: unknown }) => Promise<unknown>>();
  const tokenGet = vi.fn(async () => 'test-token');
  const tokenInvalidate = vi.fn();
  const createTokenManagerMock = vi.fn((_config: unknown) => ({ get: tokenGet, invalidate: tokenInvalidate }));
  return { fetchMock, tokenGet, tokenInvalidate, createTokenManagerMock };
});

vi.mock('ofetch', () => ({ ofetch: fetchMock }));
vi.mock('../src/runtime/server/client/tokenManager', () => ({ createTokenManager: createTokenManagerMock }));

import { createJtlClient } from '../src/runtime/server/client/jtlClient';

const VALID = {
  graphqlUrl: 'https://api.jtl-cloud.com/erp/v2/graphql',
  tokenUrl: 'https://auth.jtl-cloud.com/oauth2/token',
  clientId: 'client-id',
  clientSecret: 'client-secret',
  tenantId: 'tenant-1',
} as const;

describe('createJtlClient', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    tokenGet.mockReset();
    tokenGet.mockResolvedValue('test-token');
    tokenInvalidate.mockClear();
    createTokenManagerMock.mockClear();
  });

  it('is not configured without credentials and refuses to request', async () => {
    const client = createJtlClient({ ...VALID, clientId: '', clientSecret: '' });
    expect(client.configured).toBe(false);
    expect(createTokenManagerMock).not.toHaveBeenCalled();
    await expect(client.request('query { __typename }')).rejects.toThrow(/not configured/i);
    expect(await client.health()).toEqual({ ok: false, configured: false, error: expect.any(String) });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('builds the token manager with the renew buffer', () => {
    createJtlClient(VALID);
    expect(createTokenManagerMock).toHaveBeenCalledTimes(1);
    expect(createTokenManagerMock.mock.calls[0]![0]).toMatchObject({ clientId: 'client-id', renewBeforeExpiryS: 60 });
  });

  it('sends Authorization + X-Tenant-ID and the GraphQL operation body', async () => {
    fetchMock.mockResolvedValueOnce({ data: { QueryItems: { nodes: [] } } });
    const client = createJtlClient(VALID);

    const data = await client.request('query Q { x }', { first: 5 }, 'Q');

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0]!;
    expect(url).toBe(VALID.graphqlUrl);
    expect(options.method).toBe('POST');
    expect(options.headers.Authorization).toBe('Bearer test-token');
    expect(options.headers['X-Tenant-ID']).toBe('tenant-1');
    expect(options.body).toEqual({ operationName: 'Q', query: 'query Q { x }', variables: { first: 5 } });
    expect(data).toEqual({ QueryItems: { nodes: [] } });
  });

  it('throws when the GraphQL body carries errors (HTTP 200)', async () => {
    fetchMock.mockResolvedValueOnce({ data: null, errors: [{ message: 'boom' }] });
    const client = createJtlClient(VALID);
    await expect(client.request('q')).rejects.toThrow(/boom/);
  });

  it('throws when the body has neither data nor errors', async () => {
    fetchMock.mockResolvedValueOnce({ data: null });
    const client = createJtlClient(VALID);
    await expect(client.request('q')).rejects.toThrow(/no data/i);
  });

  it('on 401 invalidates the token and retries once with a fresh token', async () => {
    fetchMock.mockRejectedValueOnce(Object.assign(new Error('401'), { statusCode: 401 })).mockResolvedValueOnce({ data: { ok: true } });
    const client = createJtlClient(VALID);

    const data = await client.request('q');

    expect(tokenInvalidate).toHaveBeenCalledTimes(1);
    expect(tokenGet).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(data).toEqual({ ok: true });
  });

  it('health reports ok on a successful round-trip', async () => {
    fetchMock.mockResolvedValueOnce({ data: { __typename: 'Query' } });
    const client = createJtlClient(VALID);
    expect(await client.health()).toEqual({ ok: true });
  });

  it('health reports not-ok (without throwing) when the round-trip fails', async () => {
    fetchMock.mockRejectedValueOnce(Object.assign(new Error('500'), { statusCode: 500 }));
    const client = createJtlClient({ ...VALID, maxRetries: 0 });
    expect(await client.health()).toEqual({ ok: false, configured: true, error: expect.any(String) });
  });
});
