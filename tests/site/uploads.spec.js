const { test, expect } = require('../../fixtures/pageFixtures');

test.describe('File upload controls', () => {
    test.beforeEach(async ({ automationPracticePage }) => {
        await automationPracticePage.goto();
    });

    test('accepts single and multiple fixture files', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;
        const singleFile = {
            name: 'single-fixture.txt',
            mimeType: 'text/plain',
            buffer: Buffer.from('single upload fixture')
        };
        const multipleFiles = [
            {
                name: 'first-fixture.txt',
                mimeType: 'text/plain',
                buffer: Buffer.from('first upload fixture')
            },
            {
                name: 'second-fixture.txt',
                mimeType: 'text/plain',
                buffer: Buffer.from('second upload fixture')
            }
        ];

        await expect(site.uploadHeading).toBeVisible();
        await site.singleFileInput.setInputFiles(singleFile);
        await expect(site.singleFileInput).toHaveJSProperty('files.length', 1);
        expect(await site.singleFileInput.evaluate(input => input.files[0].name))
            .toBe('single-fixture.txt');
        await site.singleFileForm.locator('button').click();
        await expect(site.heading).toBeVisible();

        await site.multipleFilesInput.setInputFiles(multipleFiles);
        await expect(site.multipleFilesInput).toHaveJSProperty('files.length', 2);
        expect(await site.multipleFilesInput.evaluate(input =>
            Array.from(input.files).map(file => file.name)
        )).toEqual(['first-fixture.txt', 'second-fixture.txt']);
        await site.multipleFilesForm.locator('button').click();
        await expect(site.heading).toBeVisible();
    });

    test('handles upload submission with no selected file', async ({
        automationPracticePage
    }) => {
        const site = automationPracticePage;

        await site.singleFileForm.locator('button').click();
        await expect(site.heading).toBeVisible();
        await site.multipleFilesForm.locator('button').click();
        await expect(site.heading).toBeVisible();
    });
});
