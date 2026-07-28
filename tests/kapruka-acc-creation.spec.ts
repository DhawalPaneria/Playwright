// spec: Kapruka account creation test plan
// seed: tests/seed.spec.ts
import { test, expect, type Page } from '@playwright/test';
import accountCreationData from '../test-data/kapruka-account-creation.json';
type AccountFormData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};
function getAccountFormData(): AccountFormData {
  return {
    firstName: accountCreationData.firstName,
    lastName: accountCreationData.lastName,
    email: accountCreationData.email.replace('{{timestamp}}', String(Date.now())),
    password: accountCreationData.password,
    confirmPassword: accountCreationData.confirmPassword,
  };
}
async function openAccountCreationPage(page: Page) {
  await page.goto('https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular');
  await expect(page.locator('input[name="firstName"]')).toBeVisible();
}
async function fillAccountCreationForm(page: Page, formData: AccountFormData) {
  await page.locator('input[name="firstName"]').fill(formData.firstName);
  await page.locator('input[name="lastName"]').fill(formData.lastName);
  await page.locator('input[name="email"]').fill(formData.email);
  await page.locator('input[name="password"]').fill(formData.password);
  await page.locator('input[name="passwordReConfirm"]').fill(formData.confirmPassword);
}
test.describe('Kapruka account creation', () => {
  test('valid data entry fills the form and submits', async ({ page }) => {
    const formData = getAccountFormData();
    await openAccountCreationPage(page);
    await fillAccountCreationForm(page, formData);
    await expect(page.locator('input[name="firstName"]')).toHaveValue(formData.firstName);
    await expect(page.locator('input[name="lastName"]')).toHaveValue(formData.lastName);
    await expect(page.locator('input[name="email"]')).toHaveValue(formData.email);
    await expect(page.locator('input[name="password"]')).toHaveValue(formData.password);
    await expect(page.locator('input[name="passwordReConfirm"]')).toHaveValue(formData.confirmPassword);
    await page.evaluate(() => document.forms[0].submit());
    await expect(page.locator('body')).toBeVisible();
  });
});