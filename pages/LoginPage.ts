import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly signInButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.getByLabel('Email', { exact: true });
        this.passwordInput = page.locator('input[name="login[password]"]');
        this.signInButton = page.getByRole('button', { name: 'Sign In' });
    }

    async login(email: string, password: string) {
        await this.emailInput.waitFor({ state: 'visible' });
        await this.emailInput.fill(email);
        await this.passwordInput.waitFor({ state: 'visible' });
        await this.passwordInput.fill(password);
        await this.signInButton.click();
    }
}