const { test, expect } = require("@playwright/test");
const { customtest } = require("../../utils/fixtures");
//we mock the response
const fakePayLoadOrders = { data: [], message: "No Orders" };

customtest("Security Test Interception", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").fill("noemi@test.com");
  await page.locator("#userPassword").fill("Albastru35@");
  await page.locator("[value='Login']").click();
  await page.waitForLoadState("networkidle"); //wait until all the network calls are done
  //wait for the cards to load on the page
  await page.locator(".card-body b").first().waitFor();

  await page.locator("[routerlink*='myorders']").click();

  //Browser sends request -> API gets response( we modify the request level) ->Response renders on the browser
  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",

    (route) =>
      route.continue({
        url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6",
      }),
  );
  await page.locator("button:has-text('View')").first().click();

  await expect(
    page.getByText("You are not authorize to view this order"),
  ).toBeVisible();
});
