import { test, expect, Locator, Frame, FrameLocator } from "@playwright/test";

test("Week 2 - Intro - Task 1", async ({ page }) => {
    async function gotoURL(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    let itemsLeft: number = 0;
    let allTabTaskCount: number = 0;
    let activeTabTaskCount: number = 0;
    let completedTabTaskCount: number = 0;

    async function addToDoTask(addTask: string) {
        if (await page.locator("//a[text()='All']").isVisible()) {
            await page.locator("//a[text()='All']").click();
            await page.waitForTimeout(1000);
        }

        await page.locator("//input[@class='new-todo']").fill(addTask);
        await page.keyboard.press("Enter");
        console.log(`Added task: ${addTask}`);

        itemsLeft++;
        allTabTaskCount++;
        activeTabTaskCount++;

        expect(Number(await page.locator("//span[@class='todo-count']//strong").textContent())).toBe(itemsLeft);
    }

    async function markTaskAsDone(doneTask: string) {
        if (await page.locator("//a[text()='All']").isVisible()) {
            await page.locator("//a[text()='All']").click();
            await page.waitForTimeout(1000);
        }

        await page.locator("//label[text()='" + doneTask + "']//preceding-sibling::input").click();
        console.log(`Marked as done task: ${doneTask}`);

        itemsLeft--;
        activeTabTaskCount--;
        completedTabTaskCount++;

        expect(Number(await page.locator("//span[@class='todo-count']//strong").textContent())).toBe(itemsLeft);
    }

    async function validateTaskRowsInTab(tab: string) {
        await page.locator("//a[text()='" + tab + "']").click();
        await page.waitForTimeout(500);
        console.log(`Task rows in ${tab} tab: ` + await page.locator("//ul[@class='todo-list']//li").count());

        let tabTaskCount: number = 0;
        if (tab == "All") {
            tabTaskCount = allTabTaskCount;
        } else if (tab == "Active") {
            tabTaskCount = activeTabTaskCount;
        } else if (tab == "Completed") {
            tabTaskCount = completedTabTaskCount;
        }

        expect(await page.locator("//ul[@class='todo-list']//li").count()).toBe(tabTaskCount);
    }

    await gotoURL("https://demo.playwright.dev/todomvc/#/");
    await addToDoTask("Task One");
    await addToDoTask("Task Two");
    await addToDoTask("Task Three");
    await validateTaskRowsInTab("All");
    await validateTaskRowsInTab("Active");
    await validateTaskRowsInTab("Completed");
    await markTaskAsDone("Task One");
    await validateTaskRowsInTab("2All");
    await validateTaskRowsInTab("Active");
    await validateTaskRowsInTab("Completed");
    await markTaskAsDone("Task Two");
    await validateTaskRowsInTab("All");
    await validateTaskRowsInTab("Active");
    await validateTaskRowsInTab("Completed");
});

test("Week 2 - Intro - Task 2", async ({ page }) => {
    async function gotoURL(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    async function selectFromDropdown(value: string): Promise<string> {
        await page.locator("//a[text()='Dropdown']").click();
        await page.locator("//select[@id='dropdown']").selectOption(value);
        await expect(page.locator("//option[@selected='selected' and text()='" + value + "']")).toBeAttached();
        console.log(`Selected dropdown value: ${value}`);

        return value;
    }

    async function handleJSAlerts(alertType: string) {
        if (await page.locator("//a[text()='JavaScript Alerts']").isVisible()) {
            await page.locator("//a[text()='JavaScript Alerts']").click();
        }

        if (alertType == "JS Alert") {
            await page.getByText("Click for JS Alert").click();
        } else if (alertType == "JS Confirm") {
            await page.getByText("Click for JS Confirm").click();
        } else if (alertType == "JS Prompt") {
            await page.getByText("Click for JS Prompt").click();
        }
    }

    page.on('dialog', async dialog => {
        if (dialog.type() === 'alert') {
            expect(dialog.message()).toBe("I am a JS Alert");
            await dialog.accept();
            console.log("Alert dialog accepted");

            expect(page.locator("//p[@id='result']")).toHaveText("You successfully clicked an alert");
        } else if (dialog.type() === 'confirm') {
            expect(dialog.message()).toBe("I am a JS Confirm");
            await dialog.accept();
            console.log("Confirm dialog accepted");

            expect(page.locator("//p[@id='result']")).toHaveText("You clicked: Ok");
        } else if (dialog.type() === 'prompt') {
            expect(dialog.message()).toBe("I am a JS prompt");
            await dialog.accept("Entered prompt");
            console.log("Prompt dialog accepted");

            expect(page.locator("//p[@id='result']")).toHaveText("You entered: Entered prompt");
        }
    });

    await gotoURL("https://the-internet.herokuapp.com/");
    await selectFromDropdown("Option 1");

    await gotoURL("https://the-internet.herokuapp.com/");
    await handleJSAlerts("JS Alert");
    await handleJSAlerts("JS Confirm");
    await handleJSAlerts("JS Prompt");
});

test("Week 2 - Intro - Task 3", async ({ page }) => {
    async function gotoURL(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    async function handleiFrames(iFrameType: string) {
        if (await page.locator("//a[text()='Frames']").isVisible()) {
            await page.locator("//a[text()='Frames']").click();
        }

        await page.locator("//a[text()='" + iFrameType + "']").click();

        if (iFrameType == "Nested Frames") {
            const topFrames: string[] = ["left", "middle", "right"];
            for (let topFrame of topFrames) {
                const leftFrame: FrameLocator = page.frameLocator("//frame[@name='frame-top']").frameLocator("//frame[@name='frame-" + topFrame + "']");
                await expect(leftFrame.locator('body')).toContainText(topFrame.toUpperCase());
                console.log(`${topFrame} frame is visible`);
            }

            const bottomFrame: FrameLocator = page.frameLocator("//frame[@name='frame-bottom']");
            await expect(bottomFrame.locator('body')).toContainText("BOTTOM");
            console.log("bottom frame is visible");
        } else if (iFrameType == "iFrame") {
            await page.waitForLoadState("domcontentloaded");
            expect(page.locator("//h3")).toHaveText("An iFrame containing the TinyMCE WYSIWYG Editor");
            expect(page.frameLocator("//iframe[contains(@class,'iframe')]").locator("//body[@id='tinymce']//p")).toContainText("Your content goes here.");
        }

        await page.waitForTimeout(2000);
        await page.goBack();
    }

    await gotoURL("https://the-internet.herokuapp.com/");
    await handleiFrames("Nested Frames");
    await handleiFrames("iFrame");
});

test("Week 2 - Debugging - Task 1", async ({ page, context }) => {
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

    await gotoURL("https://www.saucedemo.com/");
    await login("standard_user", "secret_sauce");

    // intentionally asserting wrong product name.
    expect(page.locator("(//div[@class='inventory_item_name '])[1]")).toHaveText("Wrong Product Name");

    // Use below for correct product name.
    // expect(page.locator("(//div[@class='inventory_item_name '])[1]")).toHaveText("Sauce Labs Backpack");
});

// using for loop to run the test multiple times. In JAVA we have: @Test(invocationCount = 5), but no annotation in TS Playwright.
for (let i: number = 1; i <= 5; i++) {
    test("Week 2 - Debugging - Task 2 - iteration " + i, async ({ page }) => {
        async function gotoURL(url: string) {
            await page.goto(url);
            console.log(`url: ${url}`);
        }

        await gotoURL("http://uitestingplayground.com/dynamicid");

        // here, the id attribute is dynamic, so it fails if we run the test multiple times. Hence we are using a non-dynamic attribute.
        await page.locator("//button[text()='Button with Dynamic ID']").click();
    });
}

test("Week 2 - Debugging - Task 3", async ({ page }) => {
    async function gotoURL(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    await gotoURL("http://uitestingplayground.com/ajax");
    await page.locator("//button[@id='ajaxButton']").click();
    await page.waitForSelector("//p[@class='bg-success']");

    expect(page.locator("//p[@class='bg-success']")).toBeVisible();
});


// Using describe for grouping
test.describe("Week 2 - Hooks & Groups - Task 1, 2, 3", async () => {
    // use describe.configure({ mode: "parallel" }) for running tests parallely inside the group
    test.describe.configure({ mode: "parallel" });

    // beforeEach
    test.beforeEach("Using beforeEach for logging to the application", async ({ page }) => {
        console.log("Executing beforeEach");

        async function gotoURL(url: string) {
            await page.goto(url);
            console.log(`url: ${url}`);
        }

        await gotoURL("https://www.saucedemo.com/");
    });

    // afterEach
    test.afterEach("Using afterEach for logging to the application", async ({ page }, testInfo) => {
        console.log("Executing afterEach");

        // Take screenshot after every test
        await page.screenshot({
            path: `screenshots/${testInfo.title}.png`,
            fullPage: true
        });
    });

    test("Positive TC scenario", async ({ page }) => {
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

        await login("standard_user", "secret_sauce");
        await validateLogin();
    });

    test("Negative TC scenario", async ({ page }, testInfo) => {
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

        await login("locked_out_user", "secret_sauce");
        await validateLogin();
    });
});

// smoke test
test("Week 2 - Tags & Annotations - Task 1 @smoke", async ({ page }) => {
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

// regression test
test("Week 2 - Tags & Annotations - Task 1 @regression", async ({ page }) => {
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

    async function getCheckoutProductsList() {
        await page.waitForLoadState("networkidle");
        let checkoutProductsList: string[] = [];
        let checkoutProductsCount: number = await page.locator("//div[@class='inventory_item_name']").count();
        console.log("checkoutProductsCount: " + checkoutProductsCount);

        if (checkoutProductsCount > 0) {
            for (let i = 1; i <= checkoutProductsCount; i++) {
                checkoutProductsList.push(await page.locator("(//div[@class='inventory_item_name'])[" + i + "]").innerText());
            }
        }
        console.log("Checkout products: " + checkoutProductsList);

        expect(productsAddedInCart).toEqual(checkoutProductsList);
    }

    async function checkoutProducts(firstName: string, lastName: string, postalCode: string) {
        await page.locator("//button[@id='checkout']").click();
        await page.locator("//input[@id='first-name']").fill(firstName);
        await page.locator("//input[@id='last-name']").fill(lastName);
        await page.locator("//input[@id='postal-code']").fill(postalCode);
        await page.locator("//input[@id='continue']").click();
        await getCheckoutProductsList();
        await page.locator("//button[@id='finish']").click();

        expect(await page.locator("//*[@class='complete-header']").textContent()).toBe("Thank you for your order!");
    }

    await goto("https://www.saucedemo.com/");
    await login("standard_user", "secret_sauce");
    await validateLogin();
    await addProductsToCart("Sauce Labs Backpack");
    await addProductsToCart("Sauce Labs Bike Light");
    await goToCart();
    await validateProductsInCart();
    await checkoutProducts("Test", "User", "123456");
});

// use the below one for all the tests, or inside the describe block
// test.skip(({ browserName }) => browserName == "chromium", "Known todomvc issue on chromium browser");
test("Week 2 - Tags & Annotations - Task 2", async ({ page, browserName }) => {
    // use the below for a particular test
    test.info().annotations.push({ type: "skip-reason", description: "Known todomvc issue on chromium" });
    test.skip(browserName == "chromium", "Does not support chromium, hence skipping the test.");

    async function gotoURL(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    let itemsLeft: number = 0;
    let allTabTaskCount: number = 0;
    let activeTabTaskCount: number = 0;
    let completedTabTaskCount: number = 0;

    async function addToDoTask(addTask: string) {
        if (await page.locator("//a[text()='All']").isVisible()) {
            await page.locator("//a[text()='All']").click();
            await page.waitForTimeout(1000);
        }

        await page.locator("//input[@class='new-todo']").fill(addTask);
        await page.keyboard.press("Enter");
        console.log(`Added task: ${addTask}`);

        itemsLeft++;
        allTabTaskCount++;
        activeTabTaskCount++;

        expect(Number(await page.locator("//span[@class='todo-count']//strong").textContent())).toBe(itemsLeft);
    }

    await gotoURL("https://demo.playwright.dev/todomvc/#/");
    await addToDoTask("Task One");
});

// use fixme for known defect and bugs
// can also directly use test.fixme or test.skip while declaring a test
// test.fixme("fixme test", async ({ page }) => { });
test("Week 2 - Tags & Annotations - Task 3", async ({ page }) => {
    test.info().annotations.push({ type: "fixme-reason", description: "Known defect/bug" });
    test.fixme("BugId-123");

    async function gotoURL(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    await gotoURL("http://uitestingplayground.com/");

    expect(page.locator("//a[@href='/api']")).toBeVisible();
});

