const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('Date pickers', () => {
    test.beforeEach(async ({ automationPracticePage }) => {
        await automationPracticePage.goto();
    });

    test('selects single dates and submits a valid date range', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;

        await site.datePickerOne.fill('12/10/2026');
        await site.datePickerTwo.click();
        await site.datePickerDays.first().click();
        await site.startDate.fill('2026-12-10');
        await site.endDate.fill('2026-12-15');

        await expect(site.datePickerOne).toHaveValue('12/10/2026');
        await expect(site.datePickerTwo).toHaveValue(/^\d{2}\/\d{2}\/\d{4}$/);
        await expect(site.startDate).toHaveValue('2026-12-10');
        await expect(site.endDate).toHaveValue('2026-12-15');

        await site.dateRangeSubmit.click();

        await expect(site.dateRangeResult).toHaveText('You selected a range of 5 days.');
    });

    test('reports empty and reversed date ranges as invalid', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;

        await site.dateRangeSubmit.click();
        await expect(site.dateRangeResult).toHaveText('Please select both start and end dates.');

        await site.startDate.fill('2026-12-15');
        await site.endDate.fill('2026-12-10');
        await site.dateRangeSubmit.click();

        await expect(site.dateRangeResult).toHaveText('End date must be after start date.');
    });
});
