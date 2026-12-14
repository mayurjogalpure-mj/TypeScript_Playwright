import { test, expect } from "../../fixtures/users_fixture";

test("Week 2 - Fixtures - Task 1", async ({ page, users }) => {
    async function gotoURL(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    async function login(username: string, password: string) {
        await page.getByPlaceholder("Username").fill(username);
        await page.getByPlaceholder("Password").fill(password);
        await page.locator("//input[@id='login-button']").click();
        console.log("Entered credentials and clicked on the login button.");
    }

    async function validateLogin() {
        if (await page.getByRole("alert").isVisible()) {
            console.log(`Login error: ${await page.getByRole("alert").textContent()}`);
        } else {
            console.log("Login successful!");
        }
    }

    async function logOut() {
        await page.locator("//button[@id='react-burger-menu-btn']").click();
        await page.locator("//a[text()='Logout']").click();
        console.log("Logged out");
    }

    await gotoURL("https://www.saucedemo.com/");
    await login("standard_user", "secret_sauce");
    await validateLogin();
    await logOut();
    await login("locked_out_user", "secret_sauce");
    await validateLogin();
});

