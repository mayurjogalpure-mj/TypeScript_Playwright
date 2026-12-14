import { test, expect } from "@playwright/test";

// changes in playwright.config file 
// >>> running with workers: 1,
// 1 skipped
// 6 passed (31.5s)
// >>> running with workers: 3,
// 5 passed (22.2s)
// 1 skipped

// using for loop to run the test multiple times. In JAVA we have: @Test(invocationCount = 5), but no annotation in TS Playwright.
for (let i: number = 1; i <= 5; i++) {
    test("Week 3 - Config & Execution - Task 3 - 1" + i, async ({ page }) => {
        async function gotoURL(url: string) {
            await page.goto(url);
            console.log(`url: ${url}`);
        }

        await gotoURL("http://uitestingplayground.com/dynamicid");

        // here, the id attribute is dynamic, so it fails if we run the test multiple times. Hence we are using a non-dynamic attribute.
        await page.locator("//button[text()='Button with Dynamic ID']").click();
    });
}

test("Week 3 - Config & Execution - Task 3 - 2", async ({ page }) => {
    async function gotoURL(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    await gotoURL("http://uitestingplayground.com/ajax");
    await page.locator("//button[@id='ajaxButton']").click();
    await page.waitForSelector("//p[@class='bg-success']");

    expect(page.locator("//p[@class='bg-success']")).toBeVisible();
});

// use fixme for known defect and bugs
// can also directly use test.fixme or test.skip while declaring a test
// test.fixme("fixme test", async ({ page }) => { });
test("Week 3 - Config & Execution - Task 3 - 3", async ({ page }) => {
    test.info().annotations.push({ type: "fixme-reason", description: "Known defect/bug" });
    test.fixme("BugId-123");

    async function gotoURL(url: string) {
        await page.goto(url);
        console.log(`url: ${url}`);
    }

    await gotoURL("http://uitestingplayground.com/");

    expect(page.locator("//a[@href='/api']")).toBeVisible();
});