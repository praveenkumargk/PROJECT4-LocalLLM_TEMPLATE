import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateTo(path: string = '/') {
        await this.page.goto(path);
    }

    async waitForElement(locator: Locator) {
        await expect(locator).toBeVisible({ timeout: 10000 });
    }

    async clickElement(locator: Locator) {
        await this.waitForElement(locator);
        await locator.click();
    }

    async typeText(locator: Locator, text: string) {
        await this.waitForElement(locator);
        await locator.fill(text);
    }

    async getElementText(locator: Locator): Promise<string | null> {
        await this.waitForElement(locator);
        return await locator.textContent();
    }
}
