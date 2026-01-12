import { expect, test } from './fixtures';

test('homepage loads successfully', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/TanStack Start/i);
});
