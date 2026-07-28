import { test, expect } from '@playwright/test';
test('Download a file using Playwright', async ({ page }) => {
    // Open the download page
    await page.goto('https://the-internet.herokuapp.com/download');
    // Start listening for the download event BEFORE clicking
    const downloadPromise = page.waitForEvent('download');
    // Click on any downloadable file
    await page.locator('text=sample.txt').click();
    // Wait until the download starts and get the Download object
    const download = await downloadPromise;
    // Print the original downloaded file name
    console.log("Downloaded File Name:", download.suggestedFilename());
    // Save the downloaded file to your desired location
    await download.saveAs(`downloads/${download.suggestedFilename()}`);
    console.log("File downloaded successfully");
});