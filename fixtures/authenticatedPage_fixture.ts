import { test as base, expect, Page } from "@playwright/test";

type MyFixtures = {
    authenticatedPage: Page;
}

export const test = base.extend<MyFixtures>({
    authenticatedPage: async ({ page }, use) => {
        await page.goto("https://www.saucedemo.com/");
        console.log(`url: https://www.saucedemo.com/`);
        await page.getByPlaceholder("Username").fill("standard_user");
        await page.getByPlaceholder("Password").fill("secret_sauce");
        await page.locator("//input[@id='login-button']").click();
        console.log("Entered credentials and clicked on the login button.");

        expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

        await use(page);
    }
});

export { expect };