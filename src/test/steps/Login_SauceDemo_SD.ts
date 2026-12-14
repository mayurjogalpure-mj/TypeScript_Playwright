import { expect } from "@playwright/test";
import { Given, When, Then, Before } from "@cucumber/cucumber";
import { LoginPage_SauceDemo } from "../../../pages/SauceDemo/loginPage_SauceDemo";
import { CustomWorld } from "../../../hooks/CustomWorld";

let loginPage_SauceDemo: LoginPage_SauceDemo;

Before(async function (this: CustomWorld) {
    loginPage_SauceDemo = new LoginPage_SauceDemo(this.page);
});

Given('user navigates to the Sauce Demo application', async function () {
    expect(await loginPage_SauceDemo.navigateToSauceDemoApplication()).toBe("Swag Labs");
});

When('user enters the {string} {string} credentials', async function (username: string, password: string) {
    await loginPage_SauceDemo.logIntoSauceDemoApplication(username, password);
});

Then('validate the user {string}', async function (username) {
    await loginPage_SauceDemo.validateLogin(username);
});

When('user logs out from the Sauce Demo application', async function () {
    await loginPage_SauceDemo.logoutFromSauceDemoApplication();
});