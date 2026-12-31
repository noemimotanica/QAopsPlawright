const {test, expect}=require('@playwright/test');

//for running in parallel so it will use 3 workers if not will use only 1
// test.describe.configure({mode:'parallel'});
test.describe.configure({mode:'serial'});
//if the first fail it will skip the remaining execution instead of failling all the tests; it is used 'serial' for interdependent tests
test(" @Web Popup validations", async ({page}) => {

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
// await page.goto("https://google.com");
// await page.goBack();
// await page.goForward();

await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator('#hide-textbox').click();
await expect(page.locator("#displayed-text")).toBeHidden();
//listen for events -javascript events -pop-up accept or dismiss
page.on("dialog", dialog => dialog.accept());
await page.locator("#confirmbtn").click();
// page.on("dialog", dialog => dialog.dismiss());

await page.locator("#mousehover").hover();

const framesPage=page.frameLocator("#courses-iframe");
await framesPage.locator('a:has-text("All Access Plan")').first().click();
const textCheck=await framesPage.locator(".text h2").textContent();
//give me the first array; the no of subscribers
console.log(textCheck.split(' ')[1]);

//the login creates one session cookie and it generates a token for that session

});

test("Screenshot and Visual Comparison", async ({page}) => {

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator('#displayed-text').screenshot({path:'ParticalScreenshot.png'});
await page.locator('#hide-textbox').click();
await page.screenshot({path:'screenshot.png'});
await expect(page.locator("#displayed-text")).toBeHidden();

});


test('visual', async({page}) => {

await page.goto("https://www.flightaware.com/");
await expect(await page.screenshot()).toMatchSnapshot('landing.png');
});