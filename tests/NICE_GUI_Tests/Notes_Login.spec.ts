import { test, expect } from '@playwright/test';

test('This will help me to login to the Notes application', async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/notes/app/login")
    await page.getByTestId("login-email").fill("testing@abc.com")
    await page.getByTestId("login-password").fill("pass1234")
    await page.getByRole('button', { name: 'Login' }).click()
    await expect(page.getByTestId("logout")).toHaveText("Logout")
});
