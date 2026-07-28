import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
test.describe('Kapruka Login Feature', () => {
test('Verify Currency and Language', async ({ page }) => {
const homePage = new HomePage(page);
await homePage.goto();
await homePage.selectCurrency('USD');
await homePage.verifyCurrency('USD');
await homePage.selectCurrency('INR');
await homePage.verifyCurrency('INR');

await homePage.selectLanguage('Eng');
await homePage.verifyLanguage('2');

});
});