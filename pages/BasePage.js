class BasePage {
    constructor(page) {
        this.page = page;
    }

    async navigateTo(url) {
        await this.page.goto(url);
    }

    async click(selector) {
        const locator = this.page.locator(selector);
        await locator.waitFor({ state: 'visible', timeout: 10000 });
        await locator.click();
    }

    async enterText(selector, text) {
        const locator = this.page.locator(selector);
        await locator.waitFor({ state: 'visible', timeout: 10000 });
        await locator.fill(text);
    }

    async type(selector, text) {
        await this.enterText(selector, text);
    }
}

module.exports = BasePage;