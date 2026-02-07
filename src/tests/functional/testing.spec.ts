import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { TestingPage } from '../../pages/TestingPage';

test.describe('VWO Functional Tests - Testing Module', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigateTo('/login');
        await loginPage.login(process.env.VWO_USERNAME!, process.env.VWO_PASSWORD!);
    });

    test('Should create an A/B test with multiple variants', async ({ page }) => {
        const testingPage = new TestingPage(page);
        await testingPage.navigateTo('/testing/ab');

        await testingPage.startABTestCreation('Functional Test A/B', 'https://example.com');

        // Add variant logic here
        await page.click('[data-qa="add-variant"]');
        await expect(page.locator('[data-qa="variant-b"]')).toBeVisible();
    });

    test('Should define audience segments', async ({ page }) => {
        await page.goto('/testing/segmentation');
        await page.click('[data-qa="create-segment"]');
        await page.fill('[data-qa="segment-name"]', 'Mobile Users');
        await page.selectOption('[data-qa="segment-condition"]', 'Device Type');
        await page.selectOption('[data-qa="device-value"]', 'Mobile');
        await page.click('[data-qa="save-segment"]');

        await expect(page.locator('.segment-list')).toContainText('Mobile Users');
    });
});
