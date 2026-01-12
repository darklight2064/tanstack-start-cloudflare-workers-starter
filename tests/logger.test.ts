import { describe, expect, it, vi } from "vitest";
import { RedactingLogger } from "../src/lib/logger";

describe("RedactingLogger", () => {
  it("should not log if disabled", () => {
    const consoleSpy = vi.spyOn(console, "log");
    const logger = new RedactingLogger(false);
    logger.logQuery("SELECT * FROM users", []);
    expect(consoleSpy).not.toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it("should log query if enabled", () => {
    const consoleSpy = vi.spyOn(console, "log");
    const logger = new RedactingLogger(true);
    logger.logQuery("SELECT * FROM users", []);
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("[drizzle] Query: SELECT * FROM users")
    );
    consoleSpy.mockRestore();
  });

  it("should redact emails in query", () => {
    const consoleSpy = vi.spyOn(console, "log");
    const logger = new RedactingLogger(true);
    logger.logQuery("SELECT * FROM users WHERE email = 'test@example.com'", []);
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("[drizzle] Query: SELECT * FROM users WHERE email = '[REDACTED_EMAIL]'")
    );
    consoleSpy.mockRestore();
  });

  it("should redact bearer tokens in query", () => {
    const consoleSpy = vi.spyOn(console, "log");
    const logger = new RedactingLogger(true);
    logger.logQuery("Authorization: Bearer abcdef12345", []);
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("[drizzle] Query: Authorization: Bearer [REDACTED_TOKEN]")
    );
    consoleSpy.mockRestore();
  });

  it("should redact emails in params", () => {
    const consoleSpy = vi.spyOn(console, "log");
    const logger = new RedactingLogger(true);
    logger.logQuery("INSERT INTO users VALUES (?)", ["user@example.com"]);
    
    // Check params call
    const calls = consoleSpy.mock.calls;
    const paramsLog = calls.find(call => call[0].includes("Params:"));
    expect(paramsLog).toBeDefined();
    expect(paramsLog![0]).toContain('[REDACTED_EMAIL]');
    
    consoleSpy.mockRestore();
  });
});
