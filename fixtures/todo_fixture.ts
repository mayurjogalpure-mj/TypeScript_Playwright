import { test as base, expect, Page, Locator } from "@playwright/test";

type ToDoFixtures = {
    toDoPage: Page;
}

export const test = base.extend<ToDoFixtures>({
    toDoPage: async ({ page }, use) => {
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

        await use(page);
        let toDoCount: number = 0;
        toDoCount = await page.locator("//label[@data-testid='todo-title']").count();
        console.log(`toDoCount: ${toDoCount}`);
        expect(toDoCount).toBe(2);

        for (let i = 1; i <= toDoCount; i++) {
            await page.locator("//input[@class='toggle']").first().hover();
            await page.locator("//button[@class='destroy']").first().click();

            console.log("todo removed");
        }
    }
});

export { expect };