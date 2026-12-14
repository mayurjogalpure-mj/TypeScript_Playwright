import { expect } from "@playwright/test";
import { Given, When, Then, Before } from "@cucumber/cucumber";
import { CheckoutPage_SauceDemo } from "../../../pages/SauceDemo/checkoutPage_SauceDemo";
import { CustomWorld } from "../../../hooks/CustomWorld";

let checkoutPage_SauceDemo: CheckoutPage_SauceDemo;

Before(async function (this: CustomWorld) {
    checkoutPage_SauceDemo = new CheckoutPage_SauceDemo(this.page);
});

When("user checks out products with {string}, {string} & {string}", async function (firstName: string, lastName: string, pincode: string) {
    checkoutPage_SauceDemo.checkoutProducts(firstName, lastName, pincode);
});