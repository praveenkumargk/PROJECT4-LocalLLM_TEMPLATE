import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
    private readonly userNameDisplay: Locator;
    private readonly campaignNav: Locator;
    private readonly insightsNav: Locator;
    private readonly settingsIcon: Locator;

    constructor(page: Page) {
        super(page);
        this.userNameDisplay = page.locator('[data-qa="user-name"]');
        this.campaignNav = page.locator('[data-qa="nav-testing"]');
        this.insightsNav = page.locator('[data-qa="nav-insights"]');
        this.settingsIcon = page.locator('[data-qa="nav-settings"]');
    }

    async getUserName() {
        return await this.getElementText(this.userNameDisplay);
    }

    async navigateToTesting() {
        await this.clickElement(this.campaignNav);
    }

    async navigateToInsights() {
        await this.clickElement(this.insightsNav);
    }
}
