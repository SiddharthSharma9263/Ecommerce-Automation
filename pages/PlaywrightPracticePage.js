class PlaywrightPracticePage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', {
            name: 'Automation Testing Practice',
            exact: true
        }).first();
    }
}

module.exports = PlaywrightPracticePage;
