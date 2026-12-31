const { test, expect, request } = require("@playwright/test");

let webContext;

test.beforeAll(async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  //one browser context can have multiple pages

  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").fill("noemi@test.com");
  await page.locator("#userPassword").fill("Albastru35@");
  await page.locator("[value='Login']").click();
  await page.waitForLoadState("networkidle");
  //stores the logs, cookies etc all the storage session data will be stored in that json
  await context.storageState({ path: "state.json" });
  webContext = await browser.newContext({ storageState: "state.json" });
});

test("WebApi part 2", async ({}) => {
  const email = "noemi@test.com";
  const productName = "ZARA COAT 3";
  const page = await webContext.newPage();
  await page.goto("https://rahulshettyacademy.com/client");
  const products = page.locator(".card-body");

  //wait for the cards to load on the page
  await page.locator(".card-body b").first().waitFor();
  const titles = await page.locator(".card-body b").allTextContents();
  console.log(titles);
  //count the number of products displayed on the page
  const count = await products.count();
  //itereaza toate produsele de la 0-7 (sunt 8 produse)
  for (let i = 0; i < count; ++i) {
    //search from the parent element (card-body) for the child element (b)
    if ((await products.nth(i).locator("b").textContent()) === productName) {
      //checks our product name and it adds it to the cart when the condition is met
      await products.nth(i).locator("text= Add To Cart").click();
      //if we found the product in the second iteration there is no need to continue the loop, we can break it
      break;
    }
  }
  await page.locator("[routerlink*='cart']").click();
  //wait until the cart products are loaded on the page
  await page.locator("div li").first().waitFor();
  //for "is visible" auto wait is not there
  const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
  expect(bool).toBeTruthy();
  await page.locator("text=Checkout").click();
  //* used when you don't use the whole placeholder
  //press Squentially is used to type the letters one by one with a delay
  await page
    .locator("[placeholder*='Select Country']")
    .pressSequentially("ind", { delay: 100 });
  const dropdown = page.locator(".ta-results");
  await dropdown.waitFor();
  const optionsCount = await dropdown.locator("button").count();
  for (let i = 0; i < optionsCount; ++i) {
    const text = await dropdown.locator("button").nth(i).textContent();
    // === is used to check the exact match of the string, if we use == it will check for the value and not the type; includes instrad of trim
    if (text.trim() === "Indonesia") {
      await dropdown.locator("button").nth(i).click();
      break;
    }
  }
  await expect(page.locator(".user__name [type='text']").first()).toHaveText(
    email,
  );
  await page.locator(".action__submit").click();
  await expect(page.locator(".hero-primary")).toHaveText(
    " Thankyou for the order. ",
  );
  const orderID = await page
    .locator(".em-spacer-1 .ng-star-inserted")
    .textContent();
  console.log(orderID);
  await page.locator("button[routerlink*='myorders']").click();
  await page.locator("tbody").waitFor(); //because count function is not auto wait
  //Interview question: How to wait for the table to load before we start searching for the orderID in the table? get all the rows in the table and wait for them to be visible before we start searching for the orderID in the table. We can use the locator to get all the rows in the table and then use the waitFor method to wait for them to be visible before we start searching for the orderID in the table.
  const rows = await page.locator("tbody tr");

  for (let i = 0; i < (await rows.count()); ++i) {
    const rowsOrderNumber = await rows.nth(i).locator("th").textContent();
    if (orderID.includes(rowsOrderNumber)) {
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
  expect(orderID.includes(orderIdDetails)).toBeTruthy();

  //textContent returnează tot textul din element, așa cum este în HTML, inclusiv textul ascuns. innerText returnează doar textul vizibil, așa cum îl vede utilizatorul pe ecran.
});


test("web api case 2", async ({}) => {

 const email = "noemi@test.com";
  const productName = "ZARA COAT 3";
  //automatically the cookies and logs will be injected to that page; because we stored it in state json file; so we don't need login
  const page = await webContext.newPage();
  await page.goto("https://rahulshettyacademy.com/client");
  const products = page.locator(".card-body");

  //wait for the cards to load on the page
  await page.locator(".card-body b").first().waitFor();
  const titles = await page.locator(".card-body b").allTextContents();
  console.log(titles);
});