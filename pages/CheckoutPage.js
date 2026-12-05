
class CheckoutPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');

        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator('#finish');

        this.orderConfirmation = page.locator('.complete-header');
    }

    // Fill customer details
    async enterCustomerDetails(first, last, postal) {

        await this.firstName.fill(first);
        await this.lastName.fill(last);
        await this.postalCode.fill(postal);

    }

    // Continue to order overview
    async continueCheckout() {
        await this.continueButton.click();
    }

    // Finish order
    async finishOrder() {
        await this.finishButton.click();
    }

    // Verify order confirmation
    
async verifyOrderConfirmation() {

    await this.orderConfirmation.waitFor({
        state: 'visible',
        timeout: 10000
    });

    return true;
}
}

module.exports = CheckoutPage;
