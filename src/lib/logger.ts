import { type Logger } from "drizzle-orm/logger";

export class RedactingLogger implements Logger {
  private readonly isEnabled: boolean;

  constructor(isEnabled: boolean = false) {
    this.isEnabled = isEnabled;
  }

  logQuery(query: string, params: unknown[]): void {
    if (!this.isEnabled) return;

    const redactedQuery = this.redact(query);
    const redactedParams = this.redactParams(params);

    console.log(`[drizzle] Query: ${redactedQuery}`);
    if (redactedParams.length > 0) {
      console.log(`[drizzle] Params: ${JSON.stringify(redactedParams)}`);
    }
  }

  private redact(text: string): string {
    // Basic email redaction
    let result = text.replace(
      /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
      "[REDACTED_EMAIL]"
    );
    
    // Redact Bearer tokens
    result = result.replace(
      /Bearer\s+[a-zA-Z0-9\-\._~\+\/]+=*/g,
      "Bearer [REDACTED_TOKEN]"
    );

    return result;
  }

  private redactParams(params: unknown[]): unknown[] {
    return params.map((param) => {
      if (typeof param === "string") {
        return this.redact(param);
      }
      return param;
    });
  }
}
