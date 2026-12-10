const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('Dialogs and windows', () => {
    test.beforeEach(async ({ automationPracticePage }) => {
        await automationPracticePage.goto();
    });

    test('accepts the simple alert', async ({ automationPracticePage }) => {
        const site = automationPracticePage;
        const dialogPromise = site.page.waitForEvent('dialog');
        const clickPromise = site.simpleAlertButton.click();

        const dialog = await dialogPromise;
        const message = dialog.message();
        await dialog.accept();
        await clickPromise;

        expect(dialog.type()).toBe('alert');
        expect(message).toBe('I am an alert box!');
        await expect(site.heading).toBeVisible();
    });

    test('handles confirmation accept and dismiss paths', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;
        let dialogPromise = site.page.waitForEvent('dialog');
        let clickPromise = site.confirmationAlertButton.click();

        let dialog = await dialogPromise;
        const acceptMessage = dialog.message();
        await dialog.accept();
        await clickPromise;
        expect(dialog.type()).toBe('confirm');
        expect(acceptMessage).toBe('Press a button!');
        await expect(site.dialogResult).toHaveText('You pressed OK!');

        dialogPromise = site.page.waitForEvent('dialog');
        clickPromise = site.confirmationAlertButton.click();
        dialog = await dialogPromise;
        await dialog.dismiss();
        await clickPromise;
        await expect(site.dialogResult).toHaveText('You pressed Cancel!');
    });

    test('reflects accepted and cancelled prompt input', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;
        let dialogPromise = site.page.waitForEvent('dialog');
        let clickPromise = site.promptAlertButton.click();

        let dialog = await dialogPromise;
        expect(dialog.type()).toBe('prompt');
        await dialog.accept('Morgan');
        await clickPromise;
        await expect(site.dialogResult).toHaveText('Hello Morgan! How are you today?');

        await site.page.reload();
        dialogPromise = site.page.waitForEvent('dialog');
        clickPromise = site.promptAlertButton.click();
        dialog = await dialogPromise;
        await dialog.dismiss();
        await clickPromise;
        await expect(site.dialogResult).toHaveText('User cancelled the prompt.');
    });

    test('opens new-tab and popup pages without losing the home page', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;

        const newTabPromise = site.page.waitForEvent('popup');
        await site.newTabButton.click();
        const newTab = await newTabPromise;
        await newTab.waitForLoadState();
        expect(newTab.url()).not.toBe(site.homeUrl);
        await newTab.close();
        await expect(site.heading).toBeVisible();

        const popupPromise = site.page.waitForEvent('popup');
        await site.popupButton.click();
        const popup = await popupPromise;
        await popup.waitForLoadState();
        expect(popup.url()).not.toBe(site.homeUrl);
        await popup.close();
        await expect(site.heading).toBeVisible();
    });
});
