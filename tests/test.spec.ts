import { test, expect } from "@playwright/test";

test("My first test", async ({ page }) => {
    await page.goto("https://planetexl.exlservice.com/atlas");
    await page.click("//span[text()='Attendance']//ancestor::span//following-sibling::span[contains(@class,'accordion-btn-wrap')]//span[contains(@class,'chevron-circle-down')]");
    await page.waitForTimeout(2000);
    const count = await page.locator("(//ul[@class='static'])[1]//li").count();
    console.log(count);

    const links = await page.locator("(//ul[@class='static'])[1]//li").allInnerTexts();

    for (let link of links) {
        if (link.endsWith("selected")) {
            link.replace("Currently selected", "");
        }
    }

    console.log(links);

    expect(links.length).toBeGreaterThan(0);
});