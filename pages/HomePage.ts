import { type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly createAccountLink: Locator;
  readonly signInLink: Locator;
  readonly signOutLink: Locator;
  readonly welcomeMessage: Locator;
  readonly cartCounter: Locator;
  readonly miniCartButton: Locator;
  readonly miniCartProceedToCheckoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.createAccountLink = page.locator('header').getByRole('link', { name: 'Create an Account' });
    this.signInLink = page.locator('header').getByRole('link', { name: 'Sign In' });
    this.signOutLink = page.locator('header').getByRole('link', { name: 'Sign Out' });
    this.welcomeMessage = page.locator('header span.logged-in').first();
    this.cartCounter = page.locator('a.showcart .counter-number');
    this.miniCartButton = page.locator('a.showcart');
    this.miniCartProceedToCheckoutButton = page.locator('#top-cart-btn-checkout');
  }

  async goto() {
    await this.page.goto('/');
  }
}