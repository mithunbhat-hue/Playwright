const {test, expect} = require('@playwright/test');

test ('Assignment 1', async ({browser}) => 
{
const browserContext = await browser.newContext();
const page = await browserContext.newPage();
await page.goto('https://eventhub.rahulshettyacademy.com');
await expect(page.getByText('Sign in to EventHub')).toBeVisible();
await expect(page.getByPlaceholder('you@email.com')).toBeVisible;
await expect(page.getByRole('button', {'name' : 'Sign In'})).toBeVisible();

});

test ('second part', async ({page}) =>
{
await page.goto('https://eventhub.rahulshettyacademy.com');
await page.locator('#password').isVisible();
await expect(page).toHaveURL(/login/);
await expect(page.getByText('Sign in to EventHub')).toBeVisible();


});
