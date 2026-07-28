import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
test.describe('Kapruka Login Feature', () => {
test('Valid user should login successfully', async ({ page }) => {
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.isLoaded();
await loginPage.login(
  process.env.TEST_EMAIL || 'user2402@gmail.com',
  process.env.TEST_PASSWORD || 'Admin123'
);
//QA, Staging, Pre Prod, SIT
await loginPage.verifyUrlContains('account');

});
});