const { Given, When, Then } = require('@cucumber/cucumber');
const LoginPage = require('../pages/LoginPage');

Given('User launch the application', async function () {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.navigateToLoginPage();
});

When('User enter the username and password', async function () {
    await this.loginPage.login(
        'standard_user',
        'secret_sauce'
    );
});
When('User click on the login button',async function () {
    await this.loginPage.clickLoginButton();
});

Then('the user should be redirected to the dashboard', async function () {
    await this.loginPage.waitForDashboard();
});