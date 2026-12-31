const {test, expect} = require('@playwright/test');



    test('@Web Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "noemi@test.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Albastru35@");
   await page.getByRole('button',{name:"Login"}).click();
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle'); //wait until all the network calls are done
   //wait for the cards to load on the page
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
//filter only the card we are interested
  await page.locator('.card-body').filter({hasText:'ZARA COAT 3'}).getByRole('button', {name:"Add to cart"}).click();

  await page.getByRole('listitem').getByRole('button',{name:"Cart"}).click();

//wait until the cart products are loaded on the page
await page.locator("div li").first().waitFor();
//for "is visible" auto wait is not there
await expect(page.getByText("ZARA COAT 3")).toBeVisible();
await page.getByRole("button", {name:"Checkout"}).click();
//* used when you don't use the whole placeholder
//press Squentially is used to type the letters one by one with a delay
await page.getByPlaceholder('Select Country').pressSequentially('ind');
const dropdown = page.locator(".ta-results");

await page.getByRole("button", {name:"India"}).nth(1).click();

await page.getByText("PLACE  ORDER").click();
await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();

const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderID);
await page.locator("button[routerlink*='myorders']").click();
await page.locator("tbody").waitFor(); //because count function is not auto wait
//Interview question: How to wait for the table to load before we start searching for the orderID in the table? get all the rows in the table and wait for them to be visible before we start searching for the orderID in the table. We can use the locator to get all the rows in the table and then use the waitFor method to wait for them to be visible before we start searching for the orderID in the table.
const rows=await page.locator("tbody tr");

for(let i=0; i<await rows.count(); ++i) {

const rowsOrderNumber= await rows.nth(i).locator("th").textContent();
if(orderID.includes(rowsOrderNumber)) {
//click on the view button for the order that matches the orderID
await rows.nth(i).locator('button').filter({ hasText: 'View' }).first().click();
//break the loop after clicking the view button for the matching order
break;
}
}
const orderIdDetails=await page.locator(".col-text").textContent();
expect(orderID.includes(orderIdDetails)).toBeTruthy();
});

 

 