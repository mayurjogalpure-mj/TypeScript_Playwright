import { chromium } from "@playwright/test";
import { Before, After } from "@cucumber/cucumber";
import { CustomWorld } from "./CustomWorld";

Before(async function (this: CustomWorld) {
    this.browser = await chromium.launch({ headless: false });
    this.page = await this.browser.newPage();
});

After(async function (this: CustomWorld) {
    this.browser.close();
    this.page.close();
});
