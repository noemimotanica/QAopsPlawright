const { expect, test, request } = require("@playwright/test");
const { utils } = require("xlsx");
//un obiect nu se poate apela ca functie, trebuie cu {}
const {customtest}=require('../../utils/fixtures.js');

// the fixtures will be executed first and then the actual comments -createOrder(is a fixture)
customtest("Fixtures demo", async({authenticatedPage, createOrder, testDataForOrder}) => {
    //First 2 setup brings you the reusable functions, the third is the actual data that we need
//incapsuled login; it executes the code from fixtures "custom test " and then goto 
    await authenticatedPage.goto("https://rahulshettyacademy.com/client/");
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator("tbody").waitFor();
    //when there are multiple values to return we use "createOrder.orderId" to access specific value
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
   console.log(testDataForOrder.productName);

    //authenticatedPage-my custom page; the default fixture is page
    //login to app and verify if the order is created



});