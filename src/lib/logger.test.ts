import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RedactingLogger } from "./logger";

describe("RedactingLogger", () => {
  let consoleLogSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
  });

  it("should not log anything if disabled", () => {
    const logger = new RedactingLogger(false);
    logger.logQuery("SELECT * FROM users", []);
    expect(consoleLogSpy).not.toHaveBeenCalled();
  });

  it("should log query if enabled", () => {
    const logger = new RedactingLogger(true);
    logger.logQuery("SELECT * FROM users", []);
    expect(consoleLogSpy).toHaveBeenCalledWith("[drizzle] Query: SELECT * FROM users");
  });

  it("should redact emails in query", () => {
    const logger = new RedactingLogger(true);
    const query = "SELECT * FROM users WHERE email = 'test@example.com'";
    logger.logQuery(query, []);
    expect(consoleLogSpy).toHaveBeenCalledWith(
      "[drizzle] Query: SELECT * FROM users WHERE email = '[REDACTED_EMAIL]'"
    );
  });

  it("should redact Bearer tokens in query", () => {
    const logger = new RedactingLogger(true);
    const query = "INSERT INTO tokens (value) VALUES ('Bearer abc-123.xyz_456')";
    logger.logQuery(query, []);
    // The regex in logger.ts is /Bearer\s+[a-zA-Z0-9\-\._~\+\/]+=*\/g
    // Let's ensure it matches our test case
    expect(consoleLogSpy).toHaveBeenCalledWith(
      "[drizzle] Query: INSERT INTO tokens (value) VALUES ('Bearer [REDACTED_TOKEN]')"
    );
  });

  it("should redact emails in params", () => {
    const logger = new RedactingLogger(true);
    const params = ["test@example.com", 123];
    logger.logQuery("SELECT * FROM users WHERE email = ?", params);
    
    // First call is query, second is params
    expect(consoleLogSpy).toHaveBeenNthCalledWith(
        2,
        `[drizzle] Params: ${JSON.stringify(["[REDACTED_EMAIL]", 123])}`
    );
  });
});
