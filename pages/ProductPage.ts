import { type Locator, type Page } from '@playwright/test';

export class ProductPage {
    readonly page: Page;
    readonly addToCartButton: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
        this.successMessage = page.getByText('You added');
    }

    async selectSize(size: 'XS' | 'S' | 'M' | 'L' | 'XL') {
        await this.page.locator(`[aria-label="${size}"]`).click();
    }

    async selectColor(color: 'Blue' | 'Orange' | 'Purple') {
        await this.page.locator(`[aria-label="${color}"]`).click();
    }
}