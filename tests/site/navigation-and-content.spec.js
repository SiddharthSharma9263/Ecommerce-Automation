const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('Page content and navigation', () => {
    test('displays the homepage sections and stable footer destinations', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;
        await site.goto();

        await expect(site.page).toHaveTitle('Automation Testing Practice');
        await expect(site.heading).toBeVisible();
        await expect(site.dataEntryHeading).toBeVisible();
        await expect(site.uploadHeading).toBeVisible();
        await expect(site.staticTableHeading).toBeVisible();
        await expect(site.dynamicTableHeading).toBeVisible();
        await expect(site.paginationHeading).toBeVisible();
        await expect(site.widgetHeading).toBeVisible();
        await expect(site.hiddenElementsLink).toHaveAttribute(
            'href',
            'https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html'
        );
        await expect(site.downloadFilesLink).toHaveAttribute(
            'href',
            'https://testautomationpractice.blogspot.com/p/download-files_25.html'
        );
    });

    test('navigates to PlaywrightPractice and returns home', async ({
        automationPracticePage,
        playwrightPracticePage
    }) => {
        const site = automationPracticePage;
        await site.goto();

        await site.playwrightPracticeLink.click();

        await expect(site.page).toHaveURL(
            'https://testautomationpractice.blogspot.com/p/playwrightpractice.html'
        );
        await expect(playwrightPracticePage.heading).toBeVisible();
        await site.page.goBack();

        await expect(site.page).toHaveURL(site.homeUrl);
        await expect(site.heading).toBeVisible();
    });
});
