const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('Data entry controls', () => {
    test.beforeEach(async ({ automationPracticePage }) => {
        await automationPracticePage.goto();
    });

    test('accepts text values and keeps radio and checkbox selections independent', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;

        await expect(site.dataEntryHeading).toBeVisible();
        await expect(site.name).toBeEmpty();
        await expect(site.email).toBeEmpty();
        await expect(site.phone).toBeEmpty();
        await expect(site.address).toBeEmpty();

        await site.name.fill('Taylor Tester');
        await site.email.fill('taylor@example.test');
        await site.phone.fill('5551234567');
        await site.address.fill('10 Test Lane');
        await site.male.check();
        await site.female.check();
        await site.day('sunday').check();
        await site.day('friday').check();

        await expect(site.name).toHaveValue('Taylor Tester');
        await expect(site.email).toHaveValue('taylor@example.test');
        await expect(site.phone).toHaveValue('5551234567');
        await expect(site.address).toHaveValue('10 Test Lane');
        await expect(site.female).toBeChecked();
        await expect(site.male).not.toBeChecked();
        await expect(site.day('sunday')).toBeChecked();
        await expect(site.day('friday')).toBeChecked();

        await site.day('sunday').uncheck();

        await expect(site.day('sunday')).not.toBeChecked();
        await expect(site.day('friday')).toBeChecked();
    });

    test('selects and changes country, colors, and sorted-list options', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;

        await site.country.selectOption('india');
        await site.colors.selectOption(['blue', 'white']);
        await site.animals.selectOption(['cat', 'dog']);

        await expect(site.country).toHaveValue('india');
        await expect(site.colors).toHaveValues(['blue', 'white']);
        await expect(site.animals).toHaveValues(['cat', 'dog']);

        await site.country.selectOption('canada');
        await site.colors.selectOption(['blue', 'yellow']);
        await site.animals.selectOption(['cat', 'fox']);

        await expect(site.country).toHaveValue('canada');
        await expect(site.colors).toHaveValues(['blue', 'yellow']);
        await expect(site.animals).toHaveValues(['cat', 'fox']);
    });
});
