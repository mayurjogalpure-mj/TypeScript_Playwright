import { Page, Locator, expect } from "@playwright/test";

export class CheckoutPage_SauceDemo {
    readonly checkout_Locator: Locator;
    readonly firstName_Locator: Locator;
    readonly lastName_Locator: Locator;
    readonly postalCode_Locator: Locator;
    readonly continueButton_Locator: Locator;
    readonly finishButton_Locator: Locator;

    constructor(private page: Page) {
        this.checkout_Locator = page.locator("//button[@id='checkout']");
        this.firstName_Locator = page.locator("//input[@id='first-name']");
        this.lastName_Locator = page.locator("//input[@id='last-name']");
        this.postalCode_Locator = page.locator("//input[@id='postal-code']");
        this.continueButton_Locator = page.locator("//input[@id='continue']");
        this.finishButton_Locator = page.locator("//button[@id='finish']");
    }

    async checkoutProducts(firstName: string, lastName: string, postalCode: string) {
        await this.checkout_Locator.click();
        await this.firstName_Locator.fill(firstName);
        await this.lastName_Locator.fill(lastName);
        await this.postalCode_Locator.fill(postalCode);
        await this.continueButton_Locator.click();
        await this.finishButton_Locator.click();

        expect(await this.page.locator("//*[@class='complete-header']").textContent()).toBe("Thank you for your order!");
    }
}