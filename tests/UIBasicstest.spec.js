const {test, expect} = require('@playwright/test');

test('Browser Context Plawright Test', async ({browser}) => {
//create new instance
//wait until the step is done; page tine loc de ce e mai jos comentat

//store your css selector(locator) in a variable
const context= await browser.newContext();
const page=await context.newPage();
const username= page.locator('#username');
const password= page.locator("[type='password']");
const signInButton= page.locator('#signInBtn');
const cardTitles= page.locator('.card-body a');
await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
console.log(await page.title());
//css, xpath
await username.fill('rahulshetty');
await password.fill('Learning@830$3mK2');
await signInButton.click();
//until the pop up is showing up, wait for the element to be visible
//assertions
await expect(page.locator("[style*='block']")).toContainText('Incorrect');
console.log(await page.locator("[style*='block']").textContent());

await username.fill('');
await username.fill('rahulshettyacademy');
await signInButton.click();
//select first and second element from the list of elements; it will wait until displayed
console.log(await cardTitles.nth(0).textContent());
console.log(await cardTitles.nth(1).textContent());
//return array of multiple elements; this will not wait allTextContents
//data on the web is driven by service (network) calls; we have to wait until all the calls are made for the data to be displayed on the page
const allTitles= await cardTitles.allTextContents();
console.log(allTitles);
});



test('UI controls', async ({page}) => {

await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
const username= page.locator('#username');
const password= page.locator("[type='password']");
const documentLink= page.locator("[href*='documents-request']");
const dropdown= page.locator("select.form-control");
await dropdown.selectOption('consult');
//when there are 2 elements with the same name, we can use nth(0) or nth(1) to select the first or second element
await page.locator('.radiotextsty').last().click();
await page.locator('#okayBtn').click();
//assertion
console.log(await expect(page.locator('.radiotextsty').last().isChecked()).toBeTruthy());
await page.locator('#terms').click();
await expect(page.locator('#terms').isChecked());
await page.locator('#terms').uncheck();
//await requiered only when performing the acction
expect( await page.locator('#terms').isChecked()).toBeFalsy();
await expect(documentLink).toHaveAttribute('class', 'blinkingText');

// await signInButton.click();

});

test('Child windows handling', async ({browser}) => {
//async it will not wait; it will execute all the steps;
//promise pending, rejected fulfilled
const context= await browser.newContext();
const page=await context.newPage();
await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
const username= page.locator('#username');
const documentLink= page.locator("[href*='documents-request']");
//promised is execute for paralelly execution of steps; we use array; wait for the execution to be fulfilled; get them in an object
//if we have 2 page, create another object in the array
const [newPage, newPage2]= await Promise.all([
context.waitForEvent('page'),//listen for any new page
documentLink.click(),//new page is opened
])
//textContent will grab the text if only attached to the DOM; it will not dinamically get the text we entered later; we use inputValue() to get the value dinamically from the textbox
const text= await newPage.locator('.red').textContent();
const arrayText= text.split('@');
//imparte arrayText intr-un sir de cuvinte (array) si ia primul cuvant din arrayText
const domain=arrayText[1].split(' ')[0];
// console.log(domain);
//swith back to parent page (first page)
await page.locator('#username').fill(domain);
// await page.pause();
console.log(await page.locator('#username').inputValue());
});