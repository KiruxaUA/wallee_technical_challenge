import { type Locator, type Page } from '@playwright/test';

export class OrderSuccessPage {
    readonly page: Page;
    readonly successMessage: Locator;
    readonly orderNumber: Locator;

    constructor(page: Page) {
        this.page = page;
        this.successMessage = page.getByText('Thank you for your purchase!');
        this.orderNumber = page.locator('p:has-text("Your order # is:") > span');
    }
}