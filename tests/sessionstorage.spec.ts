// tests/session-storage.spec.ts
import { test, expect } from '../Fixtures/fixtures';

test('sessionStorage has at least one key after restore', async ({ page }) => {
  await page.goto('/');

  const sessionData = await page.evaluate(() => {
    const data: Record<string, string> = {};
    for (let i = 0; i < window.sessionStorage.length; i++) {
      const key = window.sessionStorage.key(i)!;
      data[key] = window.sessionStorage.getItem(key)!;
    }
    return data;
  });

  console.log('Restored sessionStorage:', sessionData);
  expect(Object.keys(sessionData).length).toBeGreaterThan(0);
});

test('sessionStorage values match seeded data on protected page', async ({ page }) => {
  await page.goto('/inventory.html');
  //await page.pause();

  await expect(page).toHaveURL(/inventory\.html/);

  const sessionData = await page.evaluate(() => {
    const data: Record<string, string> = {};
    for (let i = 0; i < window.sessionStorage.length; i++) {
      const key = window.sessionStorage.key(i)!;
      data[key] = window.sessionStorage.getItem(key)!;
    }
    return data;
  });

  expect(sessionData.demoToken).toBe('abc123');
  expect(sessionData.demoFlag).toBe('true');
});

//login - session storage - success - inventory.html - success
//login - session storage XXX - fail - inventory.html page - fail