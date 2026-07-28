import { chromium, FullConfig } from '@playwright/test';
import path from 'path';
import fs from 'fs';

async function globalSetup(config: FullConfig) {
  //launch a browser - login to Saucedemo website - save cookies + local storage - storagesession storage
//auth.json - close the browser
  console.log('Running Global Setup (Saucedemo)...');

  const browser = await chromium.launch({ headless: false });

  const context = await browser.newContext();
  const page = await context.newPage();

  //  Login to Saucedemo
  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.waitForURL('**/inventory.html');

  const cookies = await context.cookies();
  console.log(' Cookies after login:', cookies);

  if (cookies.length === 0) {
    throw new Error('❌ No cookies found - login failed');
  }

  //  Save cookies + localStorage (auth.json)
  const storagePath = path.resolve(__dirname, '../auth.json');//absolute path
  await context.storageState({ path: storagePath });
  console.log(' auth.json created at:', storagePath);

  //  Manually seed sessionStorage — Saucedemo doesn't set any by default,
  // so we demo the mechanism ourselves
  await page.evaluate(() => {
    window.sessionStorage.setItem('demoToken', 'abc123');
    window.sessionStorage.setItem('demoFlag', 'true');
  });

  //  Extract sessionStorage — MUST happen before browser.close()
  const sessionStorageData = await page.evaluate(() => {
    const data: Record<string, string> = {};
    for (let i = 0; i < window.sessionStorage.length; i++) {
      const key = window.sessionStorage.key(i)!;
      data[key] = window.sessionStorage.getItem(key)!;
    }
    return data;
  });

  console.log('📦 sessionStorage captured:', sessionStorageData);

  const sessionDir = path.resolve(__dirname, '../fixtures/auth');
  if (!fs.existsSync(sessionDir)) {
    fs.mkdirSync(sessionDir, { recursive: true });
  }

  fs.writeFileSync(
    path.resolve(sessionDir, 'session-storage.json'),
    JSON.stringify(sessionStorageData, null, 2)
  );

  console.log(' session-storage.json created');

  await browser.close();
}

export default globalSetup;