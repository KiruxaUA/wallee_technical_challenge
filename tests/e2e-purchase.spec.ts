import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { OrderSuccessPage } from '../pages/OrderSuccessPage';
import { generateNewUser } from '../utils/test-data';

test.describe('End-to-End Purchase Flow', () => {
  test('should allow a guest user to purchase a product', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const checkoutPage = new CheckoutPage(page);
    const orderSuccessPage = new OrderSuccessPage(page);
    const guestUser = generateNewUser();

    // 1. Navigate to the homepage and select the product directly.
    await homePage.goto();
    await page.getByRole('link', { name: 'Radiant Tee' }).first().click();

    // 2. Select options and add to cart
    await productPage.selectSize('M');
    await productPage.selectColor('Blue');
    await productPage.addToCartButton.click();
    await expect(productPage.successMessage).toBeVisible();
    await expect(homePage.cartCounter).toHaveText('1');

    // 3. Proceed to checkout
    await homePage.miniCartButton.click();
    await homePage.miniCartProceedToCheckoutButton.click();
    
    // 4. Fill shipping details
    await checkoutPage.fillShippingDetails(guestUser);
    await checkoutPage.nextButton.click();
    await page.waitForTimeout(5000);
    
    // 5. Place order
    await expect(page.getByText('Payment Method', { exact: true })).toBeVisible();
    await checkoutPage.selectPaymentMethod('Check / Money order');
    await checkoutPage.placeOrderButton.click();
    
    // 6. Verify order confirmation
    await expect(orderSuccessPage.successMessage).toBeVisible({ timeout: 20000 });
    await expect(orderSuccessPage.orderNumber).toBeVisible();
    await expect(page).toHaveURL(/success/);
  });
});