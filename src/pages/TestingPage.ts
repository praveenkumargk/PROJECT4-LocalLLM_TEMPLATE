import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class TestingPage extends BasePage {
    private readonly createButton: Locator;
    private readonly abTestOption: Locator;
    private readonly campaignNameInput: Locator;
    private readonly urlInput: Locator;
    private readonly nextButton: Locator;

    constructor(page: Page) {
        super(page);
        this.createButton = page.locator('[data-qa="create-campaign"]');
        this.abTestOption = page.locator('[data-qa="ab-test-option"]');
        this.campaignNameInput = page.locator('[data-qa="campaign-name-input"]');
        this.urlInput = page.locator('[data-qa="url-input"]');
        this.nextButton = page.locator('[data-qa="next-step"]');
    }

    async startABTestCreation(name: string, url: string) {
        await this.clickElement(this.createButton);
        await this.clickElement(this.abTestOption);
        await this.typeText(this.campaignNameInput, name);
        await this.typeText(this.urlInput, url);
        await this.clickElement(this.nextButton);
    }
}
