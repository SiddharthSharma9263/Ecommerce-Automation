const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('Special controls', () => {
    test.beforeEach(async ({ automationPracticePage }) => {
        await automationPracticePage.goto();
    });

    test('toggles the dynamic button between start and stop', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;

        await expect(site.dynamicButton).toHaveText('START');
        await site.dynamicButton.click();
        await expect(site.dynamicButton).toHaveText('STOP');
        await site.dynamicButton.click();
        await expect(site.dynamicButton).toHaveText('START');
    });

    test('exposes an SVG and interactive controls inside ShadowDOM', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;

        await expect(site.svgElements.first()).toBeVisible();
        await site.shadowTextInput.fill('Shadow DOM value');
        await site.shadowCheckbox.check();

        await expect(site.shadowTextInput).toHaveValue('Shadow DOM value');
        await expect(site.shadowCheckbox).toBeChecked();
    });
});
