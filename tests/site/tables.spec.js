const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('Tables', () => {
    test.beforeEach(async ({ automationPracticePage }) => {
        await automationPracticePage.goto();
    });

    test('renders the static book table with populated rows', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;
        const table = site.staticBookTable;

        await expect(site.staticTableHeading).toBeVisible();
        await expect(table.getByRole('columnheader')).toHaveText([
            'BookName',
            'Author',
            'Subject',
            'Price'
        ]);
        await expect(table.locator('tbody tr td')).not.toHaveCount(0);
    });

    test('renders the dynamic metrics table without fixed-value assumptions', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;
        const table = site.dynamicMetricsTable;

        await expect(site.dynamicTableHeading).toBeVisible();
        const headers = await table.getByRole('columnheader').allTextContents();
        expect(headers).toEqual(expect.arrayContaining([
            'Name',
            'Network (Mbps)',
            'Disk (MB/s)',
            'Memory (MB)',
            'CPU (%)'
        ]));
        await expect(table.locator('tbody tr').first().locator('td')).toHaveCount(5);

        const cells = await table.locator('tbody tr').first().locator('td').allTextContents();
        expect(cells.every(value => value.trim().length > 0)).toBeTruthy();
    });

    test('navigates pagination and selects a product row', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;
        const table = site.paginationTable;

        await expect(site.paginationHeading).toBeVisible();
        await expect(table.getByRole('columnheader')).toHaveText([
            'ID',
            'Name',
            'Price',
            'Select'
        ]);

        const firstPageRows = await table.locator('tbody tr').allTextContents();
        await expect(table.locator('tbody input[type="checkbox"]')).toHaveCount(5);
        await table.locator('tbody input[type="checkbox"]').first().check();
        await expect(table.locator('tbody input[type="checkbox"]').first()).toBeChecked();
        await table.locator('tbody input[type="checkbox"]').first().uncheck();

        await site.paginationLinks.filter({ hasText: /^2$/ }).click();

        await expect(table.locator('tbody tr').first()).not.toHaveText(firstPageRows[0]);
        await expect(table.locator('tbody input[type="checkbox"]')).toHaveCount(5);
    });
});
