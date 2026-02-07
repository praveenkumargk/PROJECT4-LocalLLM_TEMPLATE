import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly errorMessage: Locator;
    private readonly rememberMeCheckbox: Locator;

    constructor(page: Page) {
        super(page);
        this.emailInput = page.locator('#login-username');
        this.passwordInput = page.locator('#login-password');
        this.loginButton = page.locator('#js-login-btn');
        this.errorMessage = page.locator('.notification-box-description');
        this.rememberMeCheckbox = page.locator('#checkbox-remember');
    }

    async login(email: string, password: string) {
        await this.typeText(this.emailInput, email);
        await this.typeText(this.passwordInput, password);
        await this.clickElement(this.loginButton);
    }

    async getErrorMessage() {
        return await this.getElementText(this.errorMessage);
    }
}
