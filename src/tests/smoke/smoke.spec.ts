import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { TestingPage } from '../../pages/TestingPage';

test.describe('VWO Smoke Tests @smoke', () => {
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;
    let testingPage: TestingPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        testingPage = new TestingPage(page);
    });

    test('Critical Path - User can login successfully', async ({ page }) => {
        await loginPage.navigateTo('/login');
        await loginPage.login(process.env.VWO_USERNAME!, process.env.VWO_PASSWORD!);

        // Assert successful login by checking dashboard element
        const userName = await dashboardPage.getUserName();
        expect(userName).toBeTruthy();
    });

    test('Critical Path - Navigate to Testing and start campaign creation', async ({ page }) => {
        // Authenticate first (can be done via state storage in a real framework)
        await loginPage.navigateTo('/login');
        await loginPage.login(process.env.VWO_USERNAME!, process.env.VWO_PASSWORD!);

        await dashboardPage.navigateToTesting();
        await testingPage.startABTestCreation('Smoke Test Campaign', 'https://vwo.com');

        // In a real scenario, we'd verify the next step in the WYSIWYG editor
        await expect(page).toHaveURL(/.*campaign-editor/);
    });

    test('Critical Path - View Reports', async ({ page }) => {
        await loginPage.navigateTo('/login');
        await loginPage.login(process.env.VWO_USERNAME!, process.env.VWO_PASSWORD!);

        await page.goto('/report/dashboard'); // Hypothetical path
        await expect(page.locator('[data-qa="report-container"]')).toBeVisible();
    });
});
