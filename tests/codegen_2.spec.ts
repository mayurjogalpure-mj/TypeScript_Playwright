import { test, expect } from "@playwright/test";

test('codegen_2', async ({ page }) => {
  await page.goto('https://planetexl.exlservice.com/atlas');
  await page.getByRole('link', { name: 'Healthcare & Life Sciences' }).click();
});