
class ProductsPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.pageTitle = page.locator('.title');
        this.inventoryItems = page.locator('.inventory_item');
        this.cartButton = page.locator('.shopping_cart_link');
    }

    // Verify products page
    async verifyProductsPage() {
        await this.pageTitle.waitFor();
    }

    // Get total products count
    async getProductsCount() {
        return await this.inventoryItems.count();
    }

    // Add product to cart
    async addProductToCart(productName) {

        const product = this.page.locator('.inventory_item')
            .filter({ hasText: productName });

        await product.locator('button').click();
    }

    // Open cart
    async openCart() {
        await this.cartButton.click();
    }
}

module.exports = ProductsPage;
