// const  base  = require("@playwright/test");
import {test as baseTest} from '@playwright/test';

//create a new object, we need to export for the framework to know about it
//interfata descrie ce forma trebuie sa aiba testDataForOrder (toate cele 3 campuri de tip string)
interface TestDataForOrder {
  username: string;
  password: string;
  productName: string;
}
//export the customTest with the fixture
export const customTest = baseTest.extend<{ testDataForOrder: TestDataForOrder }>({
  testDataForOrder: {
    username: "noemi@test.com",
    password: "Albastru35@",
    productName: "ZARA COAT 3",
  },
});