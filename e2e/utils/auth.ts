import type { APIRequestContext } from '@playwright/test';

interface TestUser {
  userId: string;
  cookies: string[];
}

/**
 * Create an anonymous test user via API.
 * Uses Better Auth's anonymous plugin - no password hashing = no CPU limits.
 * Each call creates a new user for complete test isolation.
 */
export async function createAnonymousUser(
  request: APIRequestContext,
  baseURL: string
): Promise<TestUser> {
  const headers = {
    'Origin': baseURL,
    'Content-Type': 'application/json',
  };

  // Sign in anonymously - creates a new user each time
  const response = await request.post(`${baseURL}/api/auth/sign-in/anonymous`, {
    headers,
    data: {}, // Better Auth expects a JSON body
  });

  if (!response.ok()) {
    throw new Error(`Anonymous sign-in failed: ${response.status()} ${await response.text()}`);
  }

  const data = await response.json();
  
  // Extract cookies from response
  const setCookieHeader = response.headers()['set-cookie'] || '';
  const cookies = setCookieHeader.split(',').map(c => c.trim()).filter(Boolean);

  return { 
    userId: data.user?.id || 'unknown',
    cookies,
  };
}

/**
 * Parse Set-Cookie header into Playwright cookie format
 */
export function parseCookies(cookies: string[], domain: string): Array<{
  name: string;
  value: string;
  domain: string;
  path: string;
}> {
  return cookies.map(cookie => {
    const [nameValue] = cookie.split(';');
    const [name, value] = nameValue.split('=');
    return {
      name: name.trim(),
      value: value || '',
      domain,
      path: '/',
    };
  });
}

/**
 * Authenticate a page context with an anonymous test user
 */
export async function authenticatePage(
  page: import('@playwright/test').Page,
  request: APIRequestContext,
  baseURL: string
): Promise<string> {
  const { userId, cookies } = await createAnonymousUser(request, baseURL);
  const domain = new URL(baseURL).hostname;
  await page.context().addCookies(parseCookies(cookies, domain));
  return userId;
}
