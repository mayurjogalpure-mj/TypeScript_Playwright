import { Given, When, Then, Before } from "@cucumber/cucumber";
import { InventoryPage_SauceDemo } from "../../../pages/SauceDemo/inventoryPage_SauceDemo";
import { CustomWorld } from "../../../hooks/CustomWorld";
let inventoryPage_SauceDemo: InventoryPage_SauceDemo;

Before(async function (this: CustomWorld) {
    inventoryPage_SauceDemo = new InventoryPage_SauceDemo(this.page);
});

When("user adds {string} products in the cart", async function (addProductsToCart: string) {
    for (let product of addProductsToCart.split(",")) {
        await inventoryPage_SauceDemo.addProductToCart(product);
    }
    console.log("Product added to cart:" + addProductsToCart);
});