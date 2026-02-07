import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('VWO Integration Tests - Third Party Tools', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigateTo('/login');
        await loginPage.login(process.env.VWO_USERNAME!, process.env.VWO_PASSWORD!);
    });

    test('Google Analytics integration verification', async ({ page }) => {
        await page.goto('/settings/integrations');

        // Check if GA is enabled
        const gaToggle = page.locator('[data-qa="ga-integration-toggle"]');
        await expect(gaToggle).toBeChecked();

        // Verify tracking ID field
        const gaIdInput = page.locator('[data-qa="ga-tracking-id"]');
        await expect(gaIdInput).toHaveValue(process.env.GA_TRACKING_ID!);
    });

    test('Segment integration - Verify event tracking', async ({ page }) => {
        await page.goto('/settings/integrations/segment');

        // Mock a segment event or check if the tag is present in the customer site
        // This often involves checking the network traffic
        const [request] = await Promise.all([
            page.waitForRequest(req => req.url().includes('api.segment.io')),
            page.click('[data-qa="trigger-test-event"]')
        ]);

        expect(request.postData()).toContain(process.env.SEGMENT_WRITE_KEY);
    });
});
