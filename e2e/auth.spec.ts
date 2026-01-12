import { expect, test } from "./fixtures";
import { authenticatePage } from "./utils/auth";

test.describe("Auth", () => {
  test("homepage shows authentication options", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("button", { name: /sign in with google/i })).toBeVisible();
    await expect(page.getByRole("button", { name: "Continue Anonymously" })).toBeVisible();
  });

  test("authenticated user can access dashboard", async ({ page, request, baseURL }) => {
    // Authenticate using API (no UI interaction) - per workflow requirement
    await authenticatePage(page, request, baseURL!);
    
    // Navigate to dashboard
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    
    // Verify dashboard heading is visible
    await expect(page.getByRole("heading", { name: /dashboard/i })).toBeVisible();
  });
});
