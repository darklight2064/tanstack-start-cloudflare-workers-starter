import { randomUUID } from 'crypto';

/**
 * Generate a unique trace ID for request correlation
 */
export function generateTraceId(): string {
  return randomUUID();
}

/**
 * Log trace ID to stdout in a parseable format
 * Format: [DEBUG_TRACE_ID: <uuid>]
 */
export function logTraceId(traceId: string, testName?: string): void {
  const prefix = testName ? `[${testName}] ` : '';
  console.log(`${prefix}[DEBUG_TRACE_ID: ${traceId}]`);
}

/**
 * Extract trace ID from stdout output
 * Returns the first match or null
 */
export function extractTraceId(output: string): string | null {
  const match = output.match(/\[DEBUG_TRACE_ID: ([a-f0-9-]+)\]/);
  return match ? match[1] : null;
}
