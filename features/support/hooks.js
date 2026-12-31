const { POManager } = require("../../pageobjects/POManager");
//exporta tot modulul fara acolade, nu cauta in modul ceva numit playwright
const playwright = require("@playwright/test");
const { Before, After, BeforeStep, AfterStep, Status } = require("@cucumber/cucumber");

//this is in JavaScript
//trebuie sa aiba ambele in acelasi feature file @Regression and @Validation daca sunt 2 feature files nu se ia in considerare //Before({tags:'@Regression and @Validation'}, /Before({tags:'@Regression or @Validation'}
Before(async function () {
  const browser = await playwright.chromium.launch({ headless: false });
  const context = await browser.newContext();
  this.page = await context.newPage();
  //the world constructor gets activated, la fel si cu page trebuie facut
  this.poManager = new POManager(this.page);
});

BeforeStep(async function () {
  // apply this hook to only specific scenarios
});

AfterStep(async function ({ result }) {
  if (result.status === Status.FAILED) {
    await this.page.screenshot({path:'screenhot2.png'});
  }
});

After(async function () {
  console.log("I am the last to execute");
});
