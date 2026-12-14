import { test, expect } from "../../fixtures/todo_fixture";

test("Week 2 - Fixtures - Task 3", async ({ toDoPage }) => {
    expect(await toDoPage.locator("//label[@data-testid='todo-title']").count()).toBe(2);
});