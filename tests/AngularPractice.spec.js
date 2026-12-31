const{test,expect}=require('@playwright/test');

test('Playwright Special Locators', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator("//div[@class='form-group']//input[@name='name']").fill("Noemi");
    // await page.locator("//div[@class='form-group']//input[@name='email']").fill("noemi@example.com");
    await

    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').check(); //we can use also check method instead of click
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByPlaceholder('Password').fill("Albastru35@");
    // await page.getByPlaceholder('Date of Birth').fill("01/01/1990");
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible(); //here just to check
    //assertions; timeout: 5 sec; overright timeout
    await expect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible({ timeout: 10_000 }); //here if not visible it will fail

    await page.getByRole('link', { name: 'Shop' }).click();
    await page.locator('app-card').filter({ hasText: 'Nokia Edge' }).getByRole('button', { name: 'Add' }).click();
});


test('Playwright Test timeout', async ({ page }) => {
    //expect=test level
    //wait for-waiting for the locator to load
    setTimeout(60*1000); //60 seconds; this is for the other actions,but for the expect we need to use expect.configure
    page.setDefaultTimeout(9000);
    //global timeout is just for assertions, but for the other actions we need to use setTimeout 
    const slowExpect=expect.configure  ({ timeout: 10_000 }); //here if not visible it will fail
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator("//div[@class='form-group']//input[@name='name']").fill("Noemi");
    // await page.locator("//div[@class='form-group']//input[@name='email']").fill("noemi@example.com");
   // Global -> test ->step level (respects always the test level)
   // for getByLabel to work has to be an ssociation between for and id in the DOM (like the same word, if not they are not associated and will not work)
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').check(); //we can use also check method instead of click
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByPlaceholder('Password').fill("Albastru35@");
    // await page.getByPlaceholder('Date of Birth').fill("01/01/1990");
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible(); //here just to check
    //assertions; timeout: 5 sec; overright timeout
    await slowExpect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible({ timeout: 10_000 }); //here if not visible it will fail

    await page.getByRole('link', { name: 'Shop' }).click({timeout:1500});
    //check if the text is present
    await expect(page.locator('.my-4').first()).toHaveText('Shop Name');

    await page.locator('app-card').filter({ hasText: 'Nokia Edge' }).getByRole('button', { name: 'Add' }).click();
});