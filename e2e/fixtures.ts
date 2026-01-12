import { test as base, expect } from '@playwright/test';
import { generateTraceId, logTraceId } from './utils/trace';

/**
 * Extended test fixture that automatically injects X-Debug-Trace-ID header
 * and logs the trace ID to stdout for correlation with Axiom logs.
 */
export const test = base.extend<{ traceId: string }>({
  traceId: async ({ }, use, testInfo) => {
    const traceId = generateTraceId();
    logTraceId(traceId, testInfo.title);
    await use(traceId);
  },

  // Override context to inject trace ID header on all requests
  context: async ({ context, traceId }, use) => {
    // Add header to all requests made by this context
    await context.route('**/*', async (route) => {
      const headers = {
        ...route.request().headers(),
        'X-Debug-Trace-ID': traceId,
      };
      await route.continue({ headers });
    });
    await use(context);
  },
});

export { expect };
