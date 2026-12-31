const base=require('@playwright/test');
// const {APiUtils} = require('./APiUtils.js');
const {request} = require('@playwright/test');
const loginPayload = {
  userEmail: "noemi@test.com",
  userPassword: "Albastru35@",
};
const orderPayload = {
  orders: [
    {
      country: "Cuba",
      productOrderedId: "6960eae1c941646b7a8b3ed3"
    }
  ]
};

//when exported it gets visible the custom test
exports.customtest=base.test.extend( {

    //fixture; if anyone calls the authenticatedPage the entire following block is executed
    authenticatedPage : async({browser}, use ) => {
   
   const context=await browser.newContext();
   const page=await context.newPage();
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill("noemi@test.com");
   await page.locator("#userPassword").fill("Albastru35@");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');

   await use(page); //will run this part of code after the above code is finished
   //teardown
   //close db connections
   //everything that has to be cleaned up
   await context.close();


    },

    createOrder: async({},use) => {
//use sends the page back in the fixture
  const apiContext = await request.newContext();
  const loginResponse = await apiContext.post(
    "https://rahulshettyacademy.com/api/ecom/auth/login",
    { data: loginPayload },
  );
  //200, 201
 
  //grab the response body
  const loginResponseJson = await loginResponse.json();
  //here it is just parssing the token, don't need await
  const token = loginResponseJson.token;
  console.log(token);

  //Create order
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
  const orderId = orderResponseJson.orders[0];

  //this order id will be returned after the createOrder fixture is executed at runtime; now with {} 2 values will be returned
  await use({token,orderId});

  // await context.dispose();

},

//one javascript object that automatically becomes fixture
testDataForOrder: { 

  productName: 'ADIDAS ORIGINAL',
  userEmail: "noemi@test.com",
  userPassword: "Albastru35@",
}
});

    
    


