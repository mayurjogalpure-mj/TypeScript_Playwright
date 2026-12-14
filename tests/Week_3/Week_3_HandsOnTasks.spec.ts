import { test, expect } from "@playwright/test";
import { LoginPage_SauceDemo } from "../../pages/SauceDemo/loginPage_SauceDemo"
import { InventoryPage_SauceDemo } from "../../pages/SauceDemo/inventoryPage_SauceDemo";
import { CartPage_SauceDemo } from "../../pages/SauceDemo/cartPage_SauceDemo";

// go to the playwright.config file uncomment required browsers under projects
// write the command in the terminal: npx playwright test tests/Week_3_HandsOnTasks.spec.ts
test("Week 3 - Config & Execution - Task 1, @smoke", async ({ page }) => {
    async function gotoURL(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    await gotoURL("https://demo.playwright.dev/todomvc/");
});

// add the following
// export default defineConfig({
//     use: {
//       baseURL: 'https://www.saucedemo.com',
//       trace: 'on-first-retry',
//     },

//     retries: process.env.CI ? 1 : 0,
//   });

test("Week 3 - Config & Execution - Task 2", async ({ page }) => {
    async function gotoURL(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    await gotoURL("");
});

test("Week 3 - Page Object Model - Task 1, 2 & 3 - Positive scenario", async ({ page }) => {
    // creating instances of pages 
    const loginPage_SauceDemo = new LoginPage_SauceDemo(page);
    const inventoryPage_SauceDemo = new InventoryPage_SauceDemo(page);
    const cartPage_SauceDemo = new CartPage_SauceDemo(page);

    // negative scenario
    await loginPage_SauceDemo.navigateToSauceDemoApplication();
    await loginPage_SauceDemo.logIntoSauceDemoApplication("locked_out_user", "secret_sauce");
    await loginPage_SauceDemo.logoutFromSauceDemoApplication();

    // positive scenario
    await loginPage_SauceDemo.navigateToSauceDemoApplication();
    await loginPage_SauceDemo.logIntoSauceDemoApplication("standard_user", "secret_sauce");

    expect(await inventoryPage_SauceDemo.addProductsToCart(["Sauce Labs Backpack", "Sauce Labs Bike Light"])).toEqual(await cartPage_SauceDemo.validateProductsInCart());

    await loginPage_SauceDemo.logoutFromSauceDemoApplication();
});

