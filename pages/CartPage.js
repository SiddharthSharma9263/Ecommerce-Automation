
class CartPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.cartTitle = page.locator('.title');
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('#checkout');
        this.continueShoppingButton = page.locator('#continue-shopping');
    }

    // Verify cart page
    async verifyCartPage() {
        await this.cartTitle.waitFor();
    }

    // Verify product in cart
    async verifyProduct(productName) {

        const product = this.page.locator('.cart_item')
            .filter({ hasText: productName });

        return await product.isVisible();
    }

    // Get cart item count
    async getCartItemCount() {
        return await this.cartItems.count();
    }

    // Click checkout
    async clickCheckout() {
        await this.checkoutButton.click();
    }

    // Continue shopping
    async continueShopping() {
        await this.continueShoppingButton.click();
    }
}

module.exports = CartPage;
