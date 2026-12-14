import { test, expect } from '@playwright/test';

test("codegen_1", async ({ page }) => {
    await page.goto('https://planetexl.exlservice.com/atlas');
    // await page.locator('.fa.fa-chevron-circle-down').first().click();
    // await page.locator('.fa.fa-chevron-circle-up').first().click();
    await page.locator('li:nth-child(3) > .accordion-btn-wrap > .accordion-btn.accordion-collapsed > .fa').click();
    await page.locator('.accordion-btn-wrap.accordion-active > .accordion-btn.accordion-expanded > .fa').click();
    await page.locator('.fa.fa-chevron-circle-down').first().click();
    await page.getByRole('link', { name: 'View Attendance' }).click();
    await page.locator('iframe[name="MSOPageViewerWebPart_WebPartWPQ2"]').contentFrame().locator('#ctl00_MainPlaceHolder_chkViewAll').check();
    await page.locator('iframe[name="MSOPageViewerWebPart_WebPartWPQ2"]').contentFrame().locator('#ctl00_MainPlaceHolder_chkViewAll').uncheck();
    await page.locator('.fa.fa-chevron-circle-up').first().click();
    await page.getByRole('link').nth(1).click();
});