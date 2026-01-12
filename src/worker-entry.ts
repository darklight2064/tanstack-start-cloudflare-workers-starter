import { instrument, ResolveConfigFn } from "@microlabs/otel-cf-workers";
import { Span, SpanStatusCode, trace } from "@opentelemetry/api";

interface Env {
  AXIOM_API_TOKEN: string;
  AXIOM_DATASET: string;
  AXIOM_SERVICE_NAME: string;
}

import handler from "@tanstack/react-start/server-entry";

// Axiom OTLP config
const config: ResolveConfigFn = (env: Env, _trigger) => ({
  exporter: {
    url: "https://api.axiom.co/v1/traces",
    headers: {
      Authorization: `Bearer ${env.AXIOM_API_TOKEN}`,
      "X-Axiom-Dataset": env.AXIOM_DATASET,
    },
  },
  service: { name: env.AXIOM_SERVICE_NAME },
});

// Store original console.error once at module level (no per-request overhead)
const originalConsoleError = console.error;

// Optimized: Only format error message when needed (lazy evaluation)
function recordConsoleError(span: Span, args: unknown[]) {
  // Find Error object first (cheap operation)
  const errorArg = args.find((arg): arg is Error => arg instanceof Error);
  
  if (errorArg) {
    // Fast path: Error object found
    span.recordException(errorArg);
    span.setStatus({ code: SpanStatusCode.ERROR, message: errorArg.message });
    span.addEvent("console.error", { message: errorArg.message });
  } else {
    // Slow path: No Error object, need to format message
    const firstArg = args[0];
    const message = typeof firstArg === "string" ? firstArg : String(firstArg);
    
    // Only check for error-like patterns in the first arg (avoid joining all args)
    if (message.includes("Error") || message.includes("error")) {
      span.setStatus({ code: SpanStatusCode.ERROR, message: message.slice(0, 200) });
    }
    span.addEvent("console.error", { message: message.slice(0, 500) });
  }
}

// Optimized handler
const wrappedHandler = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const tracer = trace.getTracer("worker");
    const url = new URL(request.url);
    const pathname = url.pathname;
    
    // Get user agent for client debugging
    const userAgent = request.headers.get("User-Agent") || "unknown";
    
    return tracer.startActiveSpan(
      `${request.method} ${pathname}`,
      { attributes: { 
        "http.method": request.method, 
        "http.url": pathname,
        "http.user_agent": userAgent,
      } },
      async (span) => {
        // Add debug trace ID only if present
        const debugTraceId = request.headers.get("X-Debug-Trace-ID");
        if (debugTraceId) {
          span.setAttribute("debug.trace_id", debugTraceId);
        }

        // Patch console.error for this request
        console.error = (...args: unknown[]) => {
          originalConsoleError.apply(console, args);
          recordConsoleError(span, args);
        };

        // [NEW] Patch console.log to capture SQL/Auth logs
        const originalConsoleLog = console.log;
        console.log = (...args: unknown[]) => {
          originalConsoleLog.apply(console, args);
          const firstArg = args[0];
          // Only capture string logs to avoid serialization overhead
          if (typeof firstArg === "string") {
            span.addEvent("console.log", { message: firstArg.slice(0, 1000) });
          }
        };
        
        try {
          const response = await (handler as any).fetch(request, env, ctx);
          span.setAttribute("http.status_code", response.status);
          if (response.status >= 400) {
            span.setStatus({ code: SpanStatusCode.ERROR, message: `HTTP ${response.status}` });
          }
          return response;
        } catch (error) {
          span.recordException(error as Error);
          span.setStatus({
            code: SpanStatusCode.ERROR,
            message: error instanceof Error ? error.message : String(error),
          });
          throw error;
        } finally {
          console.error = originalConsoleError;
          console.log = originalConsoleLog;
          span.end();
        }
      }
    );
  },
};

export default instrument(wrappedHandler, config);
