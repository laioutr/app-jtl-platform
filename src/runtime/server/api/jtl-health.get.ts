import { defineEventHandler, setResponseStatus } from '#imports';
import { useJtlClient } from '../client/useJtlClient';

/**
 * Connectivity smoke-test for the JTL connector: performs the OAuth token +
 * GraphQL round-trip and reports the result. Never leaks credentials.
 *
 * - 200 → token obtained and GraphQL endpoint answered.
 * - 503 → not configured, or the round-trip failed (see `error`).
 */
export default defineEventHandler(async (event) => {
  const status = await useJtlClient(event).health();
  setResponseStatus(event, status.ok ? 200 : 503);
  return { app: 'app-jtl-platform', ...status };
});
