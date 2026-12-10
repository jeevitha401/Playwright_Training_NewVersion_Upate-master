import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test('Create Order Unique Order- Verify Order @smoke', async ({ page }) => {

    // Login
    await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx');

    await page.getByLabel('Username:').fill('Tester');
    await page.getByLabel('Password:').fill('test');
    await page.getByRole('button', { name: 'Login' }).click();
    // Navigate to Order Page
    await page.getByRole('link', { name: 'Order', exact: true }).click();

    // Test Data
    const Product = 'FamilyAlbum';
    const Quantity = '5';
    const CustomerName = `Dixit${Date.now()}`;
    const Street = 'BTM';
    const City = 'Bangalore';
    const Zip = '560076';
    const CardType = 'Visa';
    const CardNumber = '1234567891';
    const Expiry = '12/23';

    // Create Order
    await page.getByRole('combobox', { name: 'Product:*' }).selectOption(Product);
    await page.getByLabel('Quantity:*').fill(Quantity);
    await page.getByLabel('Customer name:*').fill(CustomerName);
    await page.getByLabel('Street:*').fill(Street);
    await page.getByLabel('City:*').fill(City);
    await page.getByLabel('Zip:*').fill(Zip);
    await page.getByLabel(CardType).check();
    await page.getByLabel('Card Nr:*').fill(CardNumber);
    await page.getByLabel('Expire date (mm/yy):*').fill(Expiry);

    await page.getByRole('link', { name: 'Process' }).click();

    await expect(
        page.locator("//strong[contains(text(),'New order has been successfully added.')]")
    ).toBeVisible();

    // Navigate to View All Orders
    await page.getByRole('link', { name: 'View all orders' }).click();

    // Locate Newly Created Row
    const row = page.locator(
        `//table[@id='ctl00_MainContent_orderGrid']//tr[td[text()='${CustomerName}']]`
    );

    await expect(row).toBeVisible();

    // Capture Data from Table
    const orderData = {
        CustomerName: (await row.locator('td').nth(1).textContent())?.trim(),
        Product: (await row.locator('td').nth(2).textContent())?.trim(),
        Quantity: (await row.locator('td').nth(3).textContent())?.trim(),
        OrderDate: (await row.locator('td').nth(4).textContent())?.trim(),
        Street: (await row.locator('td').nth(5).textContent())?.trim(),
        City: (await row.locator('td').nth(6).textContent())?.trim(),
        State: (await row.locator('td').nth(7).textContent())?.trim(),
        Zip: (await row.locator('td').nth(8).textContent())?.trim(),
        CardType: (await row.locator('td').nth(9).textContent())?.trim(),
        CardNumber: (await row.locator('td').nth(10).textContent())?.trim(),
        Expiry: (await row.locator('td').nth(11).textContent())?.trim()
    };

    console.log(orderData);

    // Create Folder if it doesn't exist
    const outputFolder = path.join(process.cwd(), 'TestData', 'CreatedData');

    if (!fs.existsSync(outputFolder)) {
        fs.mkdirSync(outputFolder, { recursive: true });
    }

    // JSON File Name = Script Name
    const scriptName = path.basename(__filename, '.spec.ts');
    const jsonFile = path.join(outputFolder, `${scriptName}.json`);

    // Write JSON
    fs.writeFileSync(
        jsonFile,
        JSON.stringify(orderData, null, 4),
        'utf8'
    );

    console.log(`JSON File Created: ${jsonFile}`);

    // Verify Customer Exists
    await expect(page.getByText(CustomerName)).toBeVisible();

    // Logout
    await page.getByRole('link', { name: 'Logout' }).click();

    await expect(page).toHaveURL(/Login\.aspx/);
});