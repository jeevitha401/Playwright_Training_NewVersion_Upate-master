import { test, expect } from '@playwright/test';

test('This will help me to login to the DemoWebShop application', async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.getByRole('textbox', { name: 'Email:' }).fill("testing@aaa.com")
    await page.getByLabel("Password:").fill("test1234")
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('link', { name: 'Log out' })).toHaveText("Log out");
});