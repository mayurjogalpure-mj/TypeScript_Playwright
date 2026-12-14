import { test, expect, Locator } from "@playwright/test";

test("Week 1 - Intro - Task 1", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc/#/");
    await expect(page).toHaveTitle("React • TodoMVC");
});

test("Week 1 - Intro - Task 2", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc/#/");
    let taskOne: string = "This is task one";
    let taskTwo: string = "This is task two";

    await page.locator("//input[@class='new-todo']").fill(taskOne);
    await page.keyboard.press("Enter");
    await page.locator("//input[@class='new-todo']").fill(taskTwo);
    await page.keyboard.press("Enter");

    let taskOneLocator: Locator = page.locator("//label[text()='" + taskOne + "']");
    let taskTwoLocator: Locator = page.locator("//label[text()='" + taskTwo + "']");

    await expect(taskOneLocator).toBeVisible();
    await expect(taskTwoLocator).toBeVisible();
});

test("Week 1 - Intro - Task 3", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc/#/");

    let taskOne: string = "This is task one";
    let taskTwo: string = "This is task two";

    await page.locator("//input[@class='new-todo']").fill(taskOne);
    await page.keyboard.press("Enter");
    await page.locator("//input[@class='new-todo']").fill(taskTwo);
    await page.keyboard.press("Enter");

    let taskOneLocator: Locator = page.locator("//label[text()='" + taskOne + "']");
    let taskTwoLocator: Locator = page.locator("//label[text()='" + taskTwo + "']");
    await expect(taskOneLocator).toBeVisible();
    await expect(taskTwoLocator).toBeVisible();

    let allTabSelected: Locator = page.locator("//a[@class='selected' and text()='All']");
    let activeTabSelected: Locator = page.locator("//a[@class='selected' and text()='Active']");
    let activeTab: Locator = page.locator("//a[text()='Active']");

    await expect(allTabSelected).toBeVisible();
    let taskOneRadioButton: Locator = page.locator("//label[text()='" + taskOne + "']//preceding-sibling::input");
    await taskOneRadioButton.click();
    await page.waitForTimeout(1000);

    let taskOneChecked: Locator = page.locator("//label[text()='" + taskOne + "']//ancestor::li[@class='completed']");
    await expect(taskOneChecked).toBeVisible();

    await activeTab.click();
    await expect(activeTabSelected).toBeVisible();
    await expect(allTabSelected).toBeHidden();
    await expect(taskOneLocator).toBeHidden();
    await expect(taskTwoLocator).toBeVisible();
    await expect(page.locator("//label[@data-testid='todo-title']")).toHaveCount(1);
});

test("Week 1 - TypeScript Basics - Task 1", async ({ page }) => {
    interface Product {
        productName: string,
        productPrice: number,
        productQuantity: number
    }

    interface User {
        userName: string,
        cart: Product[]
    }

    async function cartTotalDetails(user: User): Promise<number> {
        return user.cart.reduce((total: number, product: Product) =>
            total + product.productPrice * product.productQuantity,
            0
        );
    }

    const user: User = {
        userName: "Mayur",
        cart: [{
            productName: "Laptop",
            productPrice: 1000,
            productQuantity: 5
        },
        {
            productName: "Mobile",
            productPrice: 500,
            productQuantity: 5
        }]
    }

    const totalPrice: number = await cartTotalDetails(user);
    console.log(`totalPrice: ${totalPrice}`);
});

test("Week 1 - TypeScript Basics - Task 2", async ({ page }) => {
    async function gotoURL(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    async function validatePageTitle(pageTitle: string) {
        expect(page).toHaveTitle(pageTitle);
        console.log(`pageTitle: ${pageTitle}`);
    }

    async function addToDoTask(toDoTask: string) {
        await page.locator("//input[@class='new-todo']").fill(toDoTask);
        await page.keyboard.press("Enter");
    }

    async function toDoTasksCount(): Promise<number> {
        const toDoTasksCount: number = await page.locator("//label[@data-testid='todo-title']").count();
        console.log(`toDoTasksCount: ${toDoTasksCount}`);
        return toDoTasksCount;
    }

    await gotoURL("https://demo.playwright.dev/todomvc/#/");
    await validatePageTitle("React • TodoMVC");

    let taskOne: string = "This is task one";
    let taskTwo: string = "This is task two";

    await addToDoTask(taskOne);
    await addToDoTask(taskTwo);
    const toDoTaskCount: number = await toDoTasksCount();

    expect(toDoTaskCount).toEqual(2);
});

test("Week 1 - TypeScript Basics - Task 3", async ({ page }) => {
    class LoginData {
        constructor(public username: string, public password: string, public isCorrect: boolean) { }
    }

    const credentials: LoginData[] = [
        new LoginData("standard_user", "secret_sauce", true),
        new LoginData("standard_user", "secret_SAUCE", false)
    ];

    async function goto(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    async function logOut() {
        await page.locator("//button[@id='react-burger-menu-btn']").click();
        await page.locator("//a[text()='Logout']").click();
        console.log("Logged out");
    }

    async function enterCredentials(username: string, password: string): Promise<boolean> {
        await page.locator("//input[@id='user-name']").fill(username);
        await page.locator("//input[@id='password']").fill(password);
        await page.locator("//input[@id='login-button']").click();

        const navigatedURL: string = page.url();
        let areCredentialsCorrect: boolean = false;
        if (navigatedURL == "https://www.saucedemo.com/inventory.html") {
            areCredentialsCorrect = true;
            console.log("Valid credentials");
            logOut();
            page.reload();
        } else {
            console.log("Invalid credentials");
            let errorMessage = await page.locator("//*[@role='alert']").textContent();
            console.log(`errorMessage: ${errorMessage}`);
            expect(errorMessage).toEqual("Epic sadface: Username and password do not match any user in this service");
        }

        return areCredentialsCorrect;
    }

    await goto("https://www.saucedemo.com/");

    for (const credential of credentials) {
        await enterCredentials(credential.username, credential.password);
    }

    page.getByRole
});

test("Week 1 - First Test & Codegen - Task 1", async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="login-credentials"]').dblclick();
    await page.locator('body').press('ControlOrMeta+c');
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="login-password"]').dblclick();
    await page.locator('body').press('ControlOrMeta+c');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.locator('[data-test="logout-sidebar-link"]').click();
});

test("Week 1 - First Test & Codegen - Task 2", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.locator("//input[@id='login-button']").click();
    await page.getByText("Open Menu").click();
    await page.getByRole("button").getByText("Logout").click();
});

test("Week 1 - First Test & Codegen - Task 3", async ({ page }) => {
    async function goto(url: string) {
        await page.goto(url);
        console.log(`goto: ${url}`);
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


    await goto("https://www.saucedemo.com/");
    await login("locked_out_user", "secret_sauce");
    await validateLogin();
});

test("Week 1 - Locators - Task 1", async ({ page }) => {
    await page.goto("https://demoqa.com/automation-practice-form");
    await page.getByPlaceholder("First Name").fill("Test");
    await page.getByPlaceholder("Last Name").fill("User");
    await page.getByPlaceholder("Mobile Number").fill("1234567890");
    await page.getByLabel("Male").first().click();
    await page.getByText("Submit").click();
});

test("Week 1 - Locators - Task 2", async ({ page }) => {
    // xpath is used when we have text, index based or complex elements.
    // css is used for simple elements. We cannot use css for text index based or complex elements.
});

test("Week 1 - Locators - Task 3", async ({ page }) => {
    async function goto(url: string) {
        await page.goto(url);
        console.log(`goto: ${url}`);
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

    let productsAddedInCart: Array<string> = [];
    async function addProductsToCart(product: string): Promise<string> {
        await page.locator("//div[text()='" + product + "']//ancestor::div[@class='inventory_item_label']//following-sibling::div[@class='pricebar']//button[text()='Add to cart']").click();
        console.log(`Added into cart: ${product}`);
        cartCount();
        productsAddedInCart.push(product);
        return product;
    }

    let count: number = 0;
    async function cartCount(): Promise<number> {
        count++;
        console.log(`Cart count: ${count}`);
        expect(Number(await page.locator("//span[@class='shopping_cart_badge']").textContent())).toBe(count);
        return count;
    }

    async function goToCart() {
        await page.locator("//a[@class='shopping_cart_link']").click();
    }

    async function validateProductsInCart() {
        for (let product of productsAddedInCart) {
            expect(product).toBe(await page.locator("//div[@class='cart_list']//div[@class='inventory_item_name' and text()='" + product + "']").textContent());
        }
        console.log(`Products in cart: ${productsAddedInCart}`);
    }

    await goto("https://www.saucedemo.com/");
    await login("standard_user", "secret_sauce");
    await validateLogin();
    await addProductsToCart("Sauce Labs Backpack");
    await addProductsToCart("Sauce Labs Bike Light");
    await goToCart();
    await validateProductsInCart();
});

