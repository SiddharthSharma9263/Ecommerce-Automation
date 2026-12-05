
const { test, expect } = require('../../fixtures/pageFixtures');

const testData = require('../../test-data/users.json');

test('Complete SauceDemo Order Flow', async ({
    page,
    loginPage,
    productsPage,
    cartPage,
    checkoutPage
}) => {

    // STEP 1: Open application using BASE_URL from .env
    await page.goto('/');

    // STEP 2: Login using environment variables
    await loginPage.login(
        process.env.SAUCE_USERNAME,
        process.env.SAUCE_PASSWORD
    );

    // STEP 3: Verify Products Page
    await expect(productsPage.pageTitle).toHaveText('Products');

    const productCount = await productsPage.getProductsCount();

    expect(productCount).toBe(
        testData.productDetails.expectedProductCount
    );

    // STEP 4: Add product to cart
    await productsPage.addProductToCart(
        testData.productDetails.productName
    );

    await expect(page.locator('.shopping_cart_badge'))
        .toHaveText('1');

    // STEP 5: Open cart
    await productsPage.openCart();

    // STEP 6: Verify cart page
    await expect(page).toHaveURL(/cart.html/);

    await expect(page.locator('.cart_item')).toHaveCount(1);

    await expect(
        page.locator('.cart_item .inventory_item_name')
    ).toHaveText(testData.productDetails.productName);

    // STEP 7: Checkout
    await cartPage.clickCheckout();

    // STEP 8: Enter customer details
    await checkoutPage.enterCustomerDetails(
        testData.customerDetails.firstName,
        testData.customerDetails.lastName,
        testData.customerDetails.postalCode
    );

    // STEP 9: Continue checkout
    await checkoutPage.continueCheckout();

    // STEP 10: Verify checkout overview
    await expect(page).toHaveURL(/checkout-step-two.html/);

    // STEP 11: Finish order
    await checkoutPage.finishOrder();

    // STEP 12: Verify order confirmation
    await expect(page).toHaveURL(/checkout-complete.html/);

    await expect(checkoutPage.orderConfirmation)
        .toHaveText('Thank you for your order!');

});
