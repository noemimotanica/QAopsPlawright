import { test, expect, Page, Locator } from "@playwright/test";
export class DashboardPage {
  productsText: Locator;
  products: Locator;
  cart: Locator;
  orders: Locator;
  page: Page;

  constructor(page: Page) {
    this.page = page;
    this.products = page.locator(".card-body");
    this.productsText = page.locator(".card-body b");
    this.cart = page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");
  }

  async searchProductAddCart(productName: string) {
    const titles = await this.productsText.allTextContents();
    console.log(titles);
    //count the number of products displayed on the page
    const count = await this.products.count();
    //itereaza toate produsele de la 0-7 (sunt 8 produse)
    for (let i = 0; i < count; ++i) {
      //search from the parent element (card-body) for the child element (b)
      if (
        (await this.products.nth(i).locator("b").textContent()) === productName
      ) {
        //checks our product name and it adds it to the cart when the condition is met
        await this.products.nth(i).locator("text= Add To Cart").click();
        //if we found the product in the second iteration there is no need to continue the loop, we can break it
        break;
      }
    }
  }

  async navigateToOrders() {
    await this.orders.click();
  }

  async navigateToCart() {
    await this.cart.click();
  }
}


