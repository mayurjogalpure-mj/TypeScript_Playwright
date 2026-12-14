import { test, expect, chromium, Browser, BrowserContext, Page } from '@playwright/test';

// test.describe is used for tests which should use common hooks. Tests outside the test.describe won't use hooks.
// This is generally a group/set of tests used for seperating from other tests, like, regression, smoke, sanity, etc
test.describe("BeforeEach Hooks - Only run hooks for this block.", async () => {

    test.beforeEach('test', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
    });

    test.afterEach('test', async ({ page }) => {
        await page.getByRole('button', { name: 'Open Menu' }).click();
        await page.locator('[data-test="logout-sidebar-link"]').click();
    });

    test('test_1', async ({ page }) => {
        await page.locator('[data-test="item-4-title-link"]').click();
        await page.locator('[data-test="add-to-cart"]').click();
        await page.locator('[data-test="back-to-products"]').click();
    });

    test('test_2 @smoke', async ({ page }) => {
        await page.locator('[data-test="item-4-title-link"]').click();
        await page.locator('[data-test="add-to-cart"]').click();
        await page.locator('[data-test="back-to-products"]').click();
        await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
        await page.locator('[data-test="shopping-cart-link"]').click();
        await page.locator('[data-test="continue-shopping"]').click();
    });

});

// this test will fail, as it is outside the describe/group which has setup and teardown hooks.
test('test_3', async ({ page }) => {
    await page.locator('[data-test="item-4-title-link"]').click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="back-to-products"]').click();
});