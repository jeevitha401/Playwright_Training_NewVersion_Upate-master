// fs - file system module in Node.js, used for reading and writing files
import fs from 'fs';
import { test, expect } from '@playwright/test';

// Interface for JSON test data
interface LoginTestData {
  test_case: string;
  uname: string;
  password: string;
  exp_res: string;
}

// Read JSON file
const jsonData = fs.readFileSync(
  './tests/TestData/WebOrder_Login_All_TCs.json',
  'utf-8'
);

// Convert JSON string into object array
const users: LoginTestData[] = JSON.parse(jsonData);


// Test Data Driven Login Tests
for (const record of users) {

  test(`WebOrder Login Functionality: ${record.test_case}`, async ({ page }) => {

    // Skip TC2 and TC4
    test.skip(
      record.test_case === 'TC2' || record.test_case === 'TC4',
      `Skipping ${record.test_case} as execution is not required`
    );


    // Navigate to application
    await page.goto(
      'http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx'
    );


    // Enter username
    await page
      .getByLabel('Username:')
      .fill(record.uname);


    // Enter password
    await page
      .getByLabel('Password:')
      .fill(record.password);


    // Click Login button
    await page
      .getByRole('button', { name: 'Login' })
      .click();


    // Validate successful login
    if (record.exp_res === 'Logout') {

      await expect(
        page.locator("a[id='ctl00_logout']")
      ).toHaveText(record.exp_res);


      console.log(`✅ ${record.test_case} Passed - Login Successful`);


      // Logout
      await page.click('text=Logout');

      await page.waitForLoadState('load');


    } 
    // Validate invalid login
    else {

      await expect(
        page.locator("//span[@id='ctl00_MainContent_status']")
      ).toHaveText(record.exp_res);


      console.log(`✅ ${record.test_case} Passed - Invalid Login Validation`);

    }

  });

}