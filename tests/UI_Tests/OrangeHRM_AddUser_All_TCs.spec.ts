import fs from "fs";
import { test, expect, Page } from '@playwright/test';

test.describe('E2E WebOrder Application Test cases', () => {
     let page: Page;
const objects = fs.readFileSync("./tests/TestData/OrangeHRM_AddUser_All_TCs.json", "utf-8");
const orders = JSON.parse(objects.toString());

test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading')).toContainText('Dashboard');

    })

for (const order of orders) {
    test(`OrangeHRM adduser using switch: ${order.TestCaseID}`, async ({  }) => {

  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  if (order.userrole) {await page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first().click();
//   if (order.Product) await page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').selectOption(order.Product);
  await page.getByRole('option', { name: order.userrole }).click();
  }
  if (order.status) {await page.locator('div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click();
  await page.getByText(order.status).click();
  }
  if(order.empName){await page.getByRole('textbox', { name: 'Type for hints...' }).click();
  await page.getByRole('textbox', { name: 'Type for hints...' }).fill(order.empName);
  await page.waitForTimeout(5000);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  }
//   let ExpUsername = "Dixit" + Math.random(); 

  if(order.Username)await page.getByRole('textbox').nth(2).fill(order.Username);
  //await page.getByRole('textbox').nth(3).click();
  if(order.Password)await page.getByRole('textbox').nth(3).fill(order.Password);
  //await page.getByRole('textbox').nth(4).click();
  if(order.ConfirmPassword)await page.getByRole('textbox').nth(4).fill(order.ConfirmPassword);
  await page.getByRole('button', { name: 'Save' }).click();
  let user = order.Username;
   // ✅ Switch for validation
   switch (order.Result.trim()) {
    case user:
        await expect(page.getByRole('table')).toContainText(order.Result.trim());
        break;

    case "Required":
        await expect(page.locator("//span[text()='Required']")).toHaveText(order.Result.trim());
        break;

    case "Passwords do not match":
        await expect(page.locator("//span[contains(@class,'oxd-input-field-error-message')]")).toHaveText(order.Result.trim());
        break;

    case "Should have at least 7 characters":
        await expect(page.locator("//span[contains(@class,'oxd-input-field-error-message')]")).toHaveText(order.Result.trim());
        break;

    case "Should be at least 5 characters":
        await expect(page.locator("//span[contains(@class,'oxd-input-field-error-message')]")).toHaveText(order.Result.trim());
        break;

    case "Your password must contain minimum 1 number":
        await expect(page.locator("//span[contains(@class,'oxd-text--span oxd-input-field-error-message')]")).toHaveText(order.Result.trim());
        break;

    case "Already exists":
        await expect(page.locator("//span[contains(@class,'oxd-text--span oxd-input-field-error-message')]")).toHaveText(order.Result.trim());
        break;

    case "Very Weak":
        await expect(page.locator("//span[contains(@class,'orangehrm-password-chip')]")).toHaveText(order.Result.trim());
        break;

    case "Weak":
        await expect(page.locator("//span[contains(@class,'orangehrm-password-chip')]")).toHaveText(order.Result.trim());
        break;

    case "Better":
        await expect(page.locator("//span[contains(@class,'orangehrm-password-chip')]")).toHaveText(order.Result.trim());
        break;

    case "Strong":
        await expect(page.locator("//span[contains(@class,'orangehrm-password-chip')]")).toHaveText(order.Result.trim());
        break;

    case "Strongest":
        await expect(page.locator("//span[contains(@class,'orangehrm-password-chip')]")).toHaveText(order.Result.trim());
        break;
   }

});
}

test.afterAll(async () => {
  await page.getByRole('img', { name: 'profile picture' }).click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
  });
})