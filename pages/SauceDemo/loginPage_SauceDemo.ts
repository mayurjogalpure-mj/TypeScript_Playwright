import { Page, Locator } from "@playwright/test";

export class LoginPage_SauceDemo {
    readonly username_Locator: Locator;
    readonly password_Locator: Locator;
    readonly loginButton_Locator: Locator;
    readonly openMenu_Locator: Locator;
    readonly logout_Locator: Locator;

    constructor(private page: Page) {
        this.username_Locator = page.locator("//input[@id='user-name']");
        this.password_Locator = page.locator("//input[@id='password']");
        this.loginButton_Locator = page.locator("//input[@id='login-button']");
        this.openMenu_Locator = page.locator("//button[@type='button' and text()='Open Menu']")
        this.logout_Locator = page.locator("//a[text()='Logout']")
    }

    async navigateToSauceDemoApplication(): Promise<string | null> {
        await this.page.goto("https://www.saucedemo.com/");
        console.log("Navigated to Sauce Demo application");

        return this.page.locator("//div[@class='login_logo']").textContent();
    }

    async logIntoSauceDemoApplication(username: string, password: string) {
        await this.username_Locator.fill(username);
        await this.password_Locator.fill(password);
        await this.loginButton_Locator.click();

        if (!(await this.page.locator("//*[@role='alert']").isVisible())) {
            console.log("Logged in to Sauce Demo Application");
        } else {
            console.log("Login error: " + await this.page.locator("//*[@role='alert']").textContent())
        }
    }

    async validateLogin(username: string): Promise<string> {
        let message: string = "";
        if (username == "standard_user") {
            message = `Logged into Sauce Demo Application with ${username}`;
            console.log(message);
        } if (username == "locked_out_user") {
            message = `Cannot log into Sauce Demo Application due to ${username}`;
            console.log(message);
        }
        return message;
    }

    async logoutFromSauceDemoApplication() {
        await this.page.waitForTimeout(1000);
        if (await this.page.locator("//button[@type='button' and text()='Open Menu']").isVisible()) {
            await this.openMenu_Locator.click();
            await this.logout_Locator.click();

            console.log("Logged out from Sauce Demo Application");
        }
    }
}