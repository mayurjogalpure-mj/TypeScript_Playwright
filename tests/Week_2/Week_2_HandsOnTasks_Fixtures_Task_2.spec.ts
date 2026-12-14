import { test, expect } from "../../fixtures/authenticatedPage_fixture";

test("Week 2 - Fixtures - Task 2 - Test 1", async ({ authenticatedPage }) => {
  expect(authenticatedPage).toHaveURL("https://www.saucedemo.com/inventory.html");
});

test("Week 2 - Fixtures - Task 2 - Test 2", async ({ authenticatedPage }) => {
  expect(authenticatedPage).toHaveURL("https://www.saucedemo.com/inventory.html");
});