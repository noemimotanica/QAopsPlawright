const {expect, custom}=require('../../utils/fixturesPractice.js')


custom('newly created event should appear on the events page', async({loginPage, createEvent }) => {


   await loginPage.goto("https://eventhub.rahulshettyacademy.com/events");
   await expect(loginPage.getByText(createEvent.title)).toBeVisible();
});