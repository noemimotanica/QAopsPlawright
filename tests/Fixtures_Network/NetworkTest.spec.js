const {test,expect}=require('@playwright/test');
const { customtest } = require('../../utils/fixtures');
//we mock the response
const fakePayLoadOrders={data:[], message:"No Orders"};




customtest('Network Response Interception', async({authenticatedPage}) => {

    //Browser sends request -> API gets response ->Response renders on the browser (we modify the response)

    // * for whatever order is there; the method starts with async and the steps with await
await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",    
   async route => {

    //grab the response by fetch and then fulfill it on the browser
    //it will fulfill with the fake message
    const response= await route.fetch();
    await route.fulfill({response, json:fakePayLoadOrders});
}

);
await authenticatedPage.locator("button[routerlink*='myorders']").click();
await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
console.log(await authenticatedPage.locator('.mt-4').textContent());






});