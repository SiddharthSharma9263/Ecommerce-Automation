
const { test: base, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const AutomationPracticePage = require('../pages/AutomationPracticePage');
const PlaywrightPracticePage = require('../pages/PlaywrightPracticePage');

const test = base.extend({

    // Login Page Fixture
    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        await use(loginPage);
    },

    // Products Page Fixture
    productsPage: async ({ page }, use) => {

        const productsPage = new ProductsPage(page);

        await use(productsPage);
    },

    // Cart Page Fixture
    cartPage: async ({ page }, use) => {

        const cartPage = new CartPage(page);

        await use(cartPage);
    },

    // Checkout Page Fixture
    checkoutPage: async ({ page }, use) => {

        const checkoutPage = new CheckoutPage(page);

        await use(checkoutPage);
    },

    automationPracticePage: async ({ page }, use) => {

        const automationPracticePage = new AutomationPracticePage(page);

        await use(automationPracticePage);
    },

    playwrightPracticePage: async ({ page }, use) => {

        const playwrightPracticePage = new PlaywrightPracticePage(page);

        await use(playwrightPracticePage);
    }

});

module.exports = { test, expect };
