import { beforeEach, describe, expect, it, vi } from 'vitest';

const { fetchMock } = vi.hoisted(() => ({
  fetchMock: vi.fn<(url: string, options: { method: string; headers: Record<string, string>; body: unknown }) => Promise<unknown>>(),
}));

vi.mock('ofetch', () => ({ ofetch: fetchMock }));

import { createTokenManager } from '../src/runtime/server/client/tokenManager';

const CONFIG = { tokenUrl: 'https://auth.jtl-cloud.com/oauth2/token', clientId: 'id', clientSecret: 'sec' } as const;

describe('createTokenManager', () => {
  beforeEach(() => fetchMock.mockReset());

  it('requests a token via Basic auth + client_credentials grant', async () => {
    fetchMock.mockResolvedValueOnce({ access_token: 'abc', expires_in: 3600, token_type: 'bearer' });
    const manager = createTokenManager(CONFIG);

    expect(await manager.get()).toBe('abc');
    const [url, options] = fetchMock.mock.calls[0]!;
    expect(url).toBe(CONFIG.tokenUrl);
    expect(options.method).toBe('POST');
    expect(options.headers['Content-Type']).toBe('application/x-www-form-urlencoded');
    expect(options.headers.Authorization).toBe(`Basic ${Buffer.from('id:sec').toString('base64')}`);
    expect(options.body).toBe('grant_type=client_credentials');
  });

  it('includes the scope when configured', async () => {
    fetchMock.mockResolvedValueOnce({ access_token: 'abc', expires_in: 3600 });
    const manager = createTokenManager({ ...CONFIG, scope: 'items.read' });
    await manager.get();
    expect(fetchMock.mock.calls[0]![1].body).toBe('grant_type=client_credentials&scope=items.read');
  });

  it('caches the token across calls (single fetch)', async () => {
    fetchMock.mockResolvedValue({ access_token: 'abc', expires_in: 3600 });
    const manager = createTokenManager(CONFIG);
    await manager.get();
    await manager.get();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('refetches after invalidate()', async () => {
    fetchMock.mockResolvedValueOnce({ access_token: 'a', expires_in: 3600 }).mockResolvedValueOnce({ access_token: 'b', expires_in: 3600 });
    const manager = createTokenManager(CONFIG);
    expect(await manager.get()).toBe('a');
    manager.invalidate();
    expect(await manager.get()).toBe('b');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('refetches when the cached token is within the renew buffer', async () => {
    // expires_in (30s) < renewBeforeExpiryS (60s) → cache is always considered stale.
    fetchMock.mockResolvedValueOnce({ access_token: 'a', expires_in: 30 }).mockResolvedValueOnce({ access_token: 'b', expires_in: 3600 });
    const manager = createTokenManager({ ...CONFIG, renewBeforeExpiryS: 60 });
    expect(await manager.get()).toBe('a');
    expect(await manager.get()).toBe('b');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('throws a descriptive error when no token is returned', async () => {
    fetchMock.mockResolvedValueOnce({ error: 'invalid_client', error_description: 'bad creds' });
    const manager = createTokenManager(CONFIG);
    await expect(manager.get()).rejects.toThrow(/invalid_client/);
  });
});
