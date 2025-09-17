import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CreateAccountPage } from '../pages/CreateAccountPage';
import { LoginPage } from '../pages/LoginPage';
import { generateNewUser, existingUser } from '../utils/test-data';

test.describe('User Authentication', () => {

  test('should allow a new user to register, log out, and log back in', async ({ page }) => {
    const homePage = new HomePage(page);
    const createAccountPage = new CreateAccountPage(page);
    const loginPage = new LoginPage(page);
    const newUser = generateNewUser();

    // 1. Create a new account
    await homePage.goto();
    await homePage.createAccountLink.click();
    await createAccountPage.fillRegistrationForm(newUser);
    await createAccountPage.createAccountButton.click();

    // 2. Verify registration was successful and user is on the account page
    await expect(page).toHaveURL(/customer\/account/);
    await expect(page.getByRole('heading', { name: 'My Account' })).toBeVisible();

    // 3. Log Out
    // NOTICE: Application contains a bug, dropdown is unfolding when click on it explicitly in autotest.
    // Manually, it's not reprodicuble.
    await page.locator('header .customer-welcome button').click();
    await homePage.signOutLink.click();
    await expect(homePage.signInLink).toBeVisible();

    // 4. Log back in with the newly created credentials
    await homePage.signInLink.click();
    await loginPage.login(newUser.email, newUser.password!); // The '!' asserts that password is not null
    await expect(homePage.welcomeMessage).toContainText('Welcome,');
  });

  test('should show an error for an already registered email', async ({ page }) => {
    const homePage = new HomePage(page);
    const createAccountPage = new CreateAccountPage(page);
    // This test can safely use the static user since we expect registration to fail.
    const userWithExistingEmail = { ...generateNewUser(), email: existingUser.email };

    await homePage.goto();
    await homePage.createAccountLink.click();
    await createAccountPage.fillRegistrationForm(userWithExistingEmail);
    await createAccountPage.createAccountButton.click();

    await expect(page).toHaveURL(/customer\/account\/create/);
  });

  test('should show an error if passwords do not match', async ({ page }) => {
    const homePage = new HomePage(page);
    const createAccountPage = new CreateAccountPage(page);
    const newUser = generateNewUser();

    await homePage.goto();
    await homePage.createAccountLink.click();
    await createAccountPage.fillRegistrationForm(newUser);
    await createAccountPage.confirmPasswordInput.fill('a-different-password');
    await createAccountPage.createAccountButton.click();
    
    await expect(page).toHaveURL(/customer\/account\/create/);
  });
});