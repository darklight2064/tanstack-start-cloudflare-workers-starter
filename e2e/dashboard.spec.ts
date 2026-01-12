import { expect, test } from "./fixtures";
import { authenticatePage } from "./utils/auth";

test.describe("Dashboard", () => {
  test("authenticated user sees dashboard heading", async ({ page, request, baseURL }) => {
    // Authenticate using API
    await authenticatePage(page, request, baseURL!);
    
    // Navigate to dashboard
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    
    // Verify dashboard heading
    await expect(page.getByRole("heading", { name: /dashboard/i })).toBeVisible();
  });

  test("dashboard shows sidebar navigation", async ({ page, request, baseURL }) => {
    await authenticatePage(page, request, baseURL!);
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    
    // Verify sidebar navigation items are visible
    await expect(page.getByRole("link", { name: /dashboard/i })).toBeVisible();
  });

  test("unauthenticated user is redirected to home", async ({ page }) => {
    // Try to access dashboard without auth
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");
    
    // Should be redirected to home page
    await expect(page.getByRole("button", { name: /sign in with google/i })).toBeVisible();
  });
});
