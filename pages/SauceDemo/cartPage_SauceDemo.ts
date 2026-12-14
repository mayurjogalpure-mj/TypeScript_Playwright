import { Page, Locator, expect } from "@playwright/test";

export class CartPage_SauceDemo {
    readonly cartIcon: Locator;
    constructor(private page: Page) {
        this.cartIcon = page.locator("//a[@class='shopping_cart_link']");
    }

    async validateProductsInCart(): Promise<(string | null)[]> {
        await this.cartIcon.click();
        await this.page.waitForLoadState("networkidle");
        let productCount: number = await this.page.locator("//div[@class='cart_item_label']//div[@class='inventory_item_name']").count();
        let productsInCart: (string | null)[] = [];
        for (let i = 1; i <= productCount; i++) {
            let productName: null | string = await this.page.locator("(//div[@class='cart_item_label']//div[@class='inventory_item_name'])[" + i + "]").textContent();
            productsInCart.push(productName);
        }
        console.log("Product added to cart:" + productsInCart);

        return productsInCart;
    }

    async validateProductInCart(products: string): Promise<string> {
        await this.cartIcon.click();
        await this.page.waitForLoadState("networkidle");
        let productCount: number = await this.page.locator("//div[@class='cart_item_label']//div[@class='inventory_item_name']").count();
        let productsInCart: (string | null)[] = [];
        for (let i = 1; i <= productCount; i++) {
            let productName: null | string = await this.page.locator("(//div[@class='cart_item_label']//div[@class='inventory_item_name'])[" + i + "]").textContent();
            productsInCart.push(productName);
        }

        expect(productsInCart).toContainEqual(products);

        return productsInCart.toString();
    }
}