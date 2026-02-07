import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('VWO UI/UX - Campaign Editor (WYSIWYG)', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigateTo('/login');
        await loginPage.login(process.env.VWO_USERNAME!, process.env.VWO_PASSWORD!);
    });

    test('Editor should load and allow basic text modification', async ({ page }) => {
        // Navigate to an existing campaign or start a new one
        await page.goto('/campaign/editor/12345'); // Mock ID

        // Wait for iframe/shadow dom if editor uses it
        const editorFrame = page.frameLocator('#vwo-editor-iframe');

        // Select an element on the página
        await editorFrame.locator('h1').first().click();

        // Modify text via editor toolbar
        await page.fill('[data-qa="editor-text-input"]', 'Modified Headline');
        await page.click('[data-qa="editor-save"]');

        // Verify changes in the preview
        await expect(editorFrame.locator('h1').first()).toHaveText('Modified Headline');
    });

    test('Drag and drop functionality in editor', async ({ page }) => {
        await page.goto('/campaign/editor/12345');

        const editorFrame = page.frameLocator('#vwo-editor-iframe');
        const source = editorFrame.locator('.draggable-element').first();
        const target = editorFrame.locator('.drop-zone').first();

        await source.dragTo(target);

        // Verify element position or state
        await expect(target.locator('.draggable-element')).toBeVisible();
    });
});
