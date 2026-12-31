const { expect, test, request } = require("@playwright/test");
const{customtest}=require('../../utils/fixtures.js');
const loginPayload = {
  userEmail: "noemi@test.com",
  userPassword: "Albastru35@",
};
const orderPayload = {
  orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }],
};

//property-value (javascript objects)

//test1, test2, test3

customtest("@API Place the order", async ({ page,createOrder }) => {
  await page.addInitScript((value) => {
    //in the browser window open local storage and set the item
    window.localStorage.setItem("token", value);
  }, createOrder.token);

  const productName = "ZARA COAT 3";
  await page.goto("https://rahulshettyacademy.com/client/");

  await page.locator("button[routerlink*='myorders']").click();
  await page.locator("tbody").waitFor(); //because count function is not auto wait
  //Interview question: How to wait for the table to load before we start searching for the orderID in the table? get all the rows in the table and wait for them to be visible before we start searching for the orderID in the table. We can use the locator to get all the rows in the table and then use the waitFor method to wait for them to be visible before we start searching for the orderID in the table.
  const rows = await page.locator("tbody tr");

  //the fixture give me already the orderId
  //instead of for loop we can use filter
  await page.locator('tbody tr').filter({hasText:createOrder.orderId}).getByRole("button", {name:"View"}).click();
  
  const orderIdDetails = await page.locator(".col-text").textContent();
  expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();
});
