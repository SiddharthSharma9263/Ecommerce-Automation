const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('Search and dropdown controls', () => {
    test.beforeEach(async ({ automationPracticePage }) => {
        await automationPracticePage.goto();
    });

    test('submits a search from the Tabs section', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;

        await expect(site.widgetHeading).toBeVisible();
        await site.wikiSearchInput.fill('Playwright automation');
        await site.wikiSearchSubmit.click();

        await expect(site.wikiSearchInput).toHaveValue('Playwright automation');
        await expect(site.wikiSearchResults).toBeVisible();
    });

    test('scrolls to and selects an appended dropdown item', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;

        await site.scrollingDropdown.focus();
        await expect(site.scrollingDropdownOptions.first()).toHaveText('Item 1');
        await site.scrollingDropdownList.evaluate(element => {
            element.scrollTop = element.scrollHeight;
        });

        const option = site.scrollingDropdownOptions.filter({ hasText: /^Item 110$/ });
        await expect(option).toHaveCount(1);
        await option.click();

        await expect(site.scrollingDropdown).toHaveValue('Item 110');
    });
});
