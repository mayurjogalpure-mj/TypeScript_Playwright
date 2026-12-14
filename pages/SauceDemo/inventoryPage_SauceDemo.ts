import { Page, Locator } from "@playwright/test";

export class InventoryPage_SauceDemo {

    constructor(private page: Page) { }

    async addProductsToCart(products: (string | null)[]): Promise<(string | null)[]> {
        for (let product of products) {
            await this.page.locator("//div[contains(@class,'inventory_item_name') and text()='" + product + "']//ancestor::div[@class='inventory_item_label']//following-sibling::div[@class='pricebar']//button[text()='Add to cart']").click();
        }
        console.log("Product added to cart:" + products);

        return products;
    }

    async addProductToCart(product: string): Promise<string> {
        await this.page.locator("//div[contains(@class,'inventory_item_name') and text()='" + product + "']//ancestor::div[@class='inventory_item_label']//following-sibling::div[@class='pricebar']//button[text()='Add to cart']").click();
        
        return product;
    }
}