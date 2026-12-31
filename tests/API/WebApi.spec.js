const { expect, test, request } = require("@playwright/test");

//property-value (javascript objects)
const loginPayload = {
  userEmail: "noemi@test.com",
  userPassword: "Albastru35@",
};
const orderPayload = {
  orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }],
};
//for const we have to initiate it, with let we can declare the variable
let orderId;
//i can access it everywhere in the test
let token;
//we need request object for API
//test function
//before test1 test2 test3, run all the test cases in sequence
test.beforeAll(async () => {
  //for any proxy details or etc
  const apiContext = await request.newContext();
  const loginResponse = await apiContext.post(
    "https://rahulshettyacademy.com/api/ecom/auth/login",
    { data: loginPayload },
  );
  //200, 201
  expect(loginResponse.ok()).toBeTruthy();
  //grab the response body
  const loginResponseJson = await loginResponse.json();
  //here it is just parssing the token, don't need await
  token = loginResponseJson.token;
  console.log(token);

  const orderResponse = await apiContext.post(
    "https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
      data: orderPayload,
      headers: {
        Authorization: token,
        "Content-type": "application/json",
      },
    },
  );
  const orderResponseJson = await orderResponse.json();
  //inspect-> network->payload->request payload (order 0, apare numarul orderului)
  console.log(orderResponseJson);
  orderId = orderResponseJson.orders[0];
});

test.beforeEach(() => {});

//test1, test2, test3

test("Order Place", async ({ page }) => {
  await page.addInitScript((value) => {
    //in the browser window open local storage and set the item
    window.localStorage.setItem("token", value);
  }, token);

  const productName = "ZARA COAT 3";
  await page.goto("https://rahulshettyacademy.com/client/");

  await page.locator("button[routerlink*='myorders']").click();
  await page.locator("tbody").waitFor(); //because count function is not auto wait
  //Interview question: How to wait for the table to load before we start searching for the orderID in the table? get all the rows in the table and wait for them to be visible before we start searching for the orderID in the table. We can use the locator to get all the rows in the table and then use the waitFor method to wait for them to be visible before we start searching for the orderID in the table.
  const rows = await page.locator("tbody tr");

  for (let i = 0; i < (await rows.count()); ++i) {
    const rowsOrderNumber = await rows.nth(i).locator("th").textContent();
    if (orderId.includes(rowsOrderNumber)) {
      //click on the view button for the order that matches the orderID
      await rows
        .nth(i)
        .locator("button")
        .filter({ hasText: "View" })
        .first()
        .click();
      //break the loop after clicking the view button for the matching order
      break;
    }
  }
  const orderIdDetails = await page.locator(".col-text").textContent();
  expect(orderId.includes(orderIdDetails)).toBeTruthy();
});
