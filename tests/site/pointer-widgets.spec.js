const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('Pointer widgets', () => {
    test.beforeEach(async ({ automationPracticePage }) => {
        await automationPracticePage.goto();
    });

    test('reveals the hover menu and completes drag and drop', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;

        await site.hoverButton.hover();
        await expect(site.hoverMenu).toBeVisible();
        await expect(site.hoverMenu.getByRole('link', { name: 'Mobiles' })).toBeVisible();
        await site.heading.hover();
        await expect(site.hoverMenu).toBeHidden();

        await site.draggable.dragTo(site.dropTarget);
        await expect(site.dropTarget).toHaveText('Dropped!');
        await expect(site.draggable).toBeVisible();
    });

    test('copies the current text on double click', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;
        await site.fieldOne.fill('POM double-click value');
        await site.copyButton.dblclick();

        await expect(site.fieldTwo).toHaveValue('POM double-click value');
    });

    test('updates the displayed range with keyboard-accessible slider handles', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;
        const initialValue = await site.sliderOutput.inputValue();

        await site.sliderHandles.first().focus();
        await site.sliderHandles.first().press('ArrowRight');
        await site.sliderHandles.last().focus();
        await site.sliderHandles.last().press('ArrowLeft');

        await expect(site.sliderOutput).not.toHaveValue(initialValue);
        await expect(site.sliderOutput).toHaveValue(/^\$\d+ - \$\d+$/);
    });
});
