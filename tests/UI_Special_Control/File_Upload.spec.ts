//import { test, expect } from require('@playwright/test');
import { test, expect } from '@playwright/test';
//const MultipleFile = ["tests/TestData/Images/Abhi.jpg","tests/TestData/WebOrder_Login.json"]
test('Flight Upload', async ({ page }) => {
        test.setTimeout(60000)
        await page.goto('https://the-internet.herokuapp.com/upload')
        await page.waitForLoadState("domcontentloaded")
        //Loading Image file
        const filepath = './tests/TestData/WebOrder_Login_All_TCs.json'
        //console.log(filepath)
        await page.locator('#file-upload').setInputFiles(filepath)
        await page.locator('#file-submit').click()
        //await page.locator('#file-submit').click({timeout:50000})
        await page.waitForSelector("//h3[normalize-space()='File Uploaded!']")
        //await page.waitForTimeout(5000)
        await expect(page.locator('#uploaded-files')).toContainText('WebOrder_Login_All_TCs.json')
        //await page.routeFromHAR
    })
