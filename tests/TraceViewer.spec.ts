import { test, expect, Locator } from "@playwright/test";

test("Trace Viewer", async ({ page, context }) => {
    // await context.tracing.start(
    //     {
    //         screenshots: true,
    //         snapshots: true

    //     });
    await page.goto("https://www.saucedemo.com/");
    await page.waitForTimeout(3000);
    await expect(page).toHaveURL("https://www.saucedemo123.com/");
    // await context.tracing.stop(
    //     {
    //         path: "test-results/Week_2_HandsOnTasks-Week-2---Intro---Task-2-chromium/trace.zip"
    //     });
}); 