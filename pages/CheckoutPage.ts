import { type Locator, type Page } from '@playwright/test';
import { UserData } from '../utils/test-data';

export class CheckoutPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly streetInput: Locator;
    readonly cityInput: Locator;
    readonly countrySelect: Locator;
    readonly stateSelect: Locator;
    readonly postCodeInput: Locator;
    readonly phoneInput: Locator;
    readonly shippingMethodRadio: Locator;
    readonly nextButton: Locator;
    readonly placeOrderButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = this.page.locator('#customer-email');
        this.firstNameInput = this.page.locator('input[name="firstname"]');
        this.lastNameInput = this.page.locator('input[name="lastname"]');
        this.streetInput = this.page.locator('input[name="street[0]"]');
        this.cityInput = this.page.locator('input[name="city"]');
        this.countrySelect = this.page.locator('select[name="country_id"]');
        this.stateSelect = this.page.locator('select[name="region_id"]');
        this.postCodeInput = this.page.locator('input[name="postcode"]');
        this.phoneInput = this.page.locator('input[name="telephone"]');
        this.shippingMethodRadio = this.page.getByLabel('Fixed');
        this.nextButton = this.page.getByRole('button', { name: 'Next' });
        this.placeOrderButton = this.page.getByRole('button', { name: 'Place Order' });
    }

    async fillShippingDetails(user: UserData) {
        await this.emailInput.waitFor({ state: 'visible', timeout: 15000 });
        
        await this.emailInput.fill(user.email);
        await this.firstNameInput.fill(user.firstName);
        await this.lastNameInput.fill(user.lastName);
        await this.streetInput.fill(user.address.street);
        await this.cityInput.fill(user.address.city);
        await this.countrySelect.selectOption({ label: user.address.country });
        // State might take a moment to populate
        await this.page.waitForTimeout(1000); 
        await this.stateSelect.selectOption({ label: user.address.state });
        await this.postCodeInput.fill(user.address.postCode);
        await this.phoneInput.fill(user.phone);
    }

    /**
     * Selects a payment method by its label text.
     * @param methodName The visible name of the payment method, e.g., 'Check / Money order'.
     */
    async selectPaymentMethod(methodName: string) {
        await this.page.getByRole('radio', { name: methodName }).click();
    }
}