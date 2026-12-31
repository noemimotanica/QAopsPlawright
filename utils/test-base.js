const  base  = require("@playwright/test");
// import {test as baseTest} from '@playwright/test';

//create a new object, we need to export for the framework to know about it
//i extend my baseTest in JavaScript
exports.customtest=base.test.extend(
    {
  testDataForOrder: {
    username: "noemi@test.com",
    password: "Albastru35@",
    productName: "ZARA COAT 3",
  }
});
