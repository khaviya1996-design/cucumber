const BasePage = require('./BasePage');

class LoginPage extends BasePage {
    constructor(page) {
        super(page);

        // Locators
        this.usernameInput = '#user-name';
        this.passwordInput = '#password';
        this.loginButton = '#login-button';

        // Dashboard element after successful login
        this.dashboardSelector = '.app_logo';
    }

    async navigateToLoginPage() {
        await this.navigateTo('https://www.saucedemo.com/');
    }

    async enterUsername(username) {
        await this.type(this.usernameInput, username);
    }

    async enterPassword(password) {
        await this.type(this.passwordInput, password);
    }

    async clickLoginButton() {
        await this.click(this.loginButton);
    }

    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

    async waitForDashboard() {
        await this.page.waitForSelector(this.dashboardSelector);
    }
}

module.exports = LoginPage;