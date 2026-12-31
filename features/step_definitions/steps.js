const { Given, When, Then } = require("@cucumber/cucumber");
const { POManager } = require("../../pageobjects/POManager");
//export the variable expect
const { expect } = require("@playwright/test");
//exporta tot modulul fara acolade, nu cauta in modul ceva numit playwright
const playwright = require("@playwright/test");

// {string} this is dynamic, can use any password and username
//Generate step definition
//npx cucumber-js
// npx cucumber-js --exit (after execution to exit the terminal)
Given(
  "a login to a Ecommerce Application with {string} and {string}",
  { timeout: 100 * 1000 },
  async function (username, password) {
    const products = this.page.locator(".card-body");
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username, password);
  },
);

When("add {string} to Cart", async function (productName) {
  this.dashboardPage = this.poManager.getDashboardPage();
  await this.dashboardPage.searchProductAddCart(productName);
  await this.dashboardPage.navigateToCart();
});

Then(
  "verify the {string} is displayed in the Cart",
  async function (productName) {
    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
  },
);

When("enter valid details and place the order", async function () {
  const ordersReviewPage = this.poManager.getOrdersReviewPage();
  await ordersReviewPage.searchCountryAndSelect("ind", "India");
  //in loc de const orderId punem this
  this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
  console.log(this.orderId);
});

Then("verify the order is present in the OrderHistory", async function () {
  await this.dashboardPage.navigateToOrders();
  const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
  await ordersHistoryPage.searchOrderAndSelect(this.orderId);
  expect(
    this.orderId.includes(await ordersHistoryPage.getOrderId()),
  ).toBeTruthy();
});

Given(
  "a login to a Ecommerce2 Application with {string} and {string}",
  async function (username, password) {
    //use async with await and this for the world constructor to be usable in any step
    usernameInput = this.page.locator("#username");
    passwordInput = this.page.locator("[type='password']");
    const signInButton = this.page.locator("#signInBtn");
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    await usernameInput.fill(username);
    await passwordInput.fill(password);
    await signInButton.click();
  },
);

Then("verify error message is displayed", async function () {
  // //until the pop up is showing up, wait for the element to be visible
  // //assertions
  await expect(this.page.locator("[style*='block']")).toContainText(
    "Incorrect",
  );
  console.log(await this.page.locator("[style*='block']").textContent());
});
