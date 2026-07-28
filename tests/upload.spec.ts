import { test, expect } from '../Fixtures/fixtures';
import { UploadPage } from '../pages/UploadPage';
test.describe('File Upload Feature', () => {
  test('User should upload file successfully', async ({ page }) => {
    const uploadPage = new UploadPage(page);
    // Step 1: Navigate
    await uploadPage.goto();
    // Step 2: Validate page loaded
    await uploadPage.isLoaded();
    // Step 3: Upload file
    await uploadPage.uploadFile('sample.txt');
    // Step 4: Verify upload
    await uploadPage.verifyUpload('sample.txt');
 
  });
});