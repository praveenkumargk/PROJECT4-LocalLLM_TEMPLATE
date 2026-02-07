import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('VWO Edge Case and Error Handling Tests', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
    });

    test('Login with invalid credentials should show error message', async ({ page }) => {
        await loginPage.navigateTo('/login');
        await loginPage.login('wrong@example.com', 'InvalidPass123');

        const error = await loginPage.getErrorMessage();
        expect(error).toContain('The username or password you entered is incorrect');
    });

    test('Concurrent edit conflict handling', async ({ browser }) => {
        // Create two separate browser contexts to simulate concurrent users
        const contextA = await browser.newContext();
        const contextB = await browser.newContext();

        const pageA = await contextA.newPage();
        const pageB = await contextB.newPage();

        // Both navigate to the same campaign
        const campaignUrl = '/campaign/edit/12345';
        await pageA.goto(campaignUrl);
        await pageB.goto(campaignUrl);

        // User A starts editing
        await pageA.fill('[data-qa="campaign-name"]', 'User A Edit');

        // User B tries to edit or save
        await pageB.fill('[data-qa="campaign-name"]', 'User B Edit');
        await pageB.click('[data-qa="save-btn"]');

        // Verify User A sees a conflict notification
        await expect(pageA.locator('.conflict-warning')).toBeVisible();

        await contextA.close();
        await contextB.close();
    });

    test('Permission boundary - Regular user cannot access admin settings', async ({ page }) => {
        // Log in as a regular user (roles would be defined in env/fixtures)
        await loginPage.navigateTo('/login');
        await loginPage.login(process.env.REGULAR_USER_EMAIL!, process.env.REGULAR_USER_PASS!);

        // Try to access account settings directly
        await page.goto('/account/settings');

        // Expect a 403 or redirect to dashboard with error
        await expect(page.locator('.access-denied-message')).toBeVisible();
        // Or check URL redirect
        await expect(page).toHaveURL(/.*dashboard/);
    });
});
