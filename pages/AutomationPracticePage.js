const HOME_URL = 'https://testautomationpractice.blogspot.com/';

class AutomationPracticePage {
    constructor(page) {
        this.page = page;
        this.homeUrl = HOME_URL;

        this.heading = page.getByRole('heading', {
            name: 'Automation Testing Practice',
            exact: true
        }).first();
        this.dataEntryHeading = page.getByRole('heading', { name: 'Data Entry Form' });
        this.uploadHeading = page.getByRole('heading', { name: 'Upload Files' });
        this.staticTableHeading = page.getByRole('heading', { name: 'Static Web Table' });
        this.dynamicTableHeading = page.getByRole('heading', { name: 'Dynamic Web Table' });
        this.paginationHeading = page.getByRole('heading', { name: 'Pagination Web Table' });
        this.widgetHeading = page.getByRole('heading', { name: 'Tabs' });

        this.name = page.locator('#name');
        this.email = page.locator('#email');
        this.phone = page.locator('#phone');
        this.address = page.locator('#textarea');
        this.male = page.locator('#male');
        this.female = page.locator('#female');
        this.country = page.locator('#country');
        this.colors = page.locator('#colors');
        this.animals = page.locator('#animals');

        this.datePickerOne = page.locator('#datepicker');
        this.datePickerTwo = page.locator('#txtDate');
        this.datePickerCalendar = page.locator('#ui-datepicker-div');
        this.datePickerDays = this.datePickerCalendar.locator(
            '.ui-datepicker-calendar td:not(.ui-datepicker-other-month) a'
        );
        this.startDate = page.locator('#start-date');
        this.endDate = page.locator('#end-date');
        this.dateRangeSubmit = page.locator('.submit-btn');
        this.dateRangeResult = page.locator('#result');

        this.singleFileInput = page.locator('#singleFileInput');
        this.multipleFilesInput = page.locator('#multipleFilesInput');
        this.singleFileForm = page.locator('#singleFileForm');
        this.multipleFilesForm = page.locator('#multipleFilesForm');

        this.staticBookTable = page.locator('table').filter({
            has: page.getByRole('columnheader', { name: 'BookName', exact: true })
        });
        this.dynamicMetricsTable = page.locator('#taskTable');
        this.paginationTable = page.locator('#productTable');
        this.paginationLinks = page.locator('#pagination a');

        this.wikiSearchInput = page.locator('#Wikipedia1_wikipedia-search-input');
        this.wikiSearchSubmit = page.locator('.wikipedia-search-button');
        this.wikiSearchResults = page.locator('.wikipedia-search-results');
        this.scrollingDropdown = page.locator('#comboBox');
        this.scrollingDropdownList = page.locator('#dropdown');
        this.scrollingDropdownOptions = this.scrollingDropdownList.locator('.option');

        this.dynamicButton = page.locator('button.start, button.stop');
        this.simpleAlertButton = page.locator('#alertBtn');
        this.confirmationAlertButton = page.locator('#confirmBtn');
        this.promptAlertButton = page.locator('#promptBtn');
        this.dialogResult = page.locator('#demo');
        this.newTabButton = page.getByRole('button', { name: 'New Tab', exact: true });
        this.popupButton = page.locator('#PopUp');

        this.hoverButton = page.getByRole('button', { name: 'Point Me', exact: true });
        this.hoverMenu = page.locator('.dropdown-content');
        this.fieldOne = page.locator('#field1');
        this.fieldTwo = page.locator('#field2');
        this.copyButton = page.getByRole('button', { name: 'Copy Text', exact: true });
        this.draggable = page.locator('#draggable');
        this.dropTarget = page.locator('#droppable');
        this.slider = page.locator('#slider-range');
        this.sliderHandles = this.slider.locator('.ui-slider-handle');
        this.sliderOutput = page.locator('#amount');

        this.svgElements = page.locator('svg');
        this.shadowTextInput = page.locator('#shadow_host input[type="text"]');
        this.shadowCheckbox = page.locator('#shadow_host input[type="checkbox"]');
        this.playwrightPracticeLink = page.getByRole('link', {
            name: 'PlaywrightPractice',
            exact: true
        });
        this.hiddenElementsLink = page.getByRole('link', {
            name: 'Hidden Elements & AJAX',
            exact: true
        });
        this.downloadFilesLink = page.getByRole('link', {
            name: 'Download Files',
            exact: true
        });
    }

    async goto() {
        await this.page.goto(this.homeUrl);
    }

    day(name) {
        return this.page.locator(`#${name.toLowerCase()}`);
    }
}

module.exports = AutomationPracticePage;
