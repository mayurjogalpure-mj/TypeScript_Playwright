import { expect } from "@playwright/test";
import { Given, When, Then, Before } from "@cucumber/cucumber";
import { CartPage_SauceDemo } from "../../../pages/SauceDemo/cartPage_SauceDemo";
import { CustomWorld } from "../../../hooks/CustomWorld";

let cartPage_SauceDemo: CartPage_SauceDemo;

Before(async function (this: CustomWorld) {
    cartPage_SauceDemo = new CartPage_SauceDemo(this.page);
});

Then("validate {string} products in the cart", async function (validateProductsInCart: string) {
    for (let product of validateProductsInCart.split(",")) {
        await cartPage_SauceDemo.validateProductInCart(product);
    }
    console.log("Product validated to cart:" + validateProductsInCart);
});