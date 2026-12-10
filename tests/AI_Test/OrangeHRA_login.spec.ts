import { expect, test } from '@playwright/test';

test('Log in and create a unique SmartBear Web Order', async ({ page }) => {
	const uniqueCustomerName = `Playwright Order ${Date.now()}`;

	await page.goto('http://secure.smartbearsoftware.com/samples/TestComplete11/WebOrders/Login.aspx');

	await page.getByRole('textbox', { name: 'Username:' }).fill('Tester');
	await page.getByRole('textbox', { name: 'Password:' }).fill('test');
	await page.getByRole('button', { name: 'Login' }).click();

	await expect(page).toHaveURL(/\/WebOrders\/default\.aspx$/i);
	await expect(page.getByRole('heading', { name: 'Web Orders' })).toBeVisible();
	await expect(page.getByText('Welcome, Tester!', { exact: true })).toBeVisible();

	await page.getByRole('link', { name: 'Order', exact: true }).click();
	await expect(page.getByRole('heading', { name: 'Order', exact: true })).toBeVisible();
	await page.getByRole('textbox', { name: 'Quantity:*' }).fill('1');
	await page.getByRole('textbox', { name: 'Customer name:*' }).fill(uniqueCustomerName);
	await page.getByRole('textbox', { name: 'Street:*' }).fill('1 Test Street');
	await page.getByRole('textbox', { name: 'City:*' }).fill('Testville');
	await page.getByRole('textbox', { name: 'State:' }).fill('CA');
	await page.getByRole('textbox', { name: 'Zip:*' }).fill('90210');
	await page.getByRole('radio', { name: 'Visa' }).check();
	await page.getByRole('textbox', { name: 'Card Nr:*' }).fill('4111111111111111');
	await page.getByRole('textbox', { name: 'Expire date (mm/yy):*' }).fill('12/30');
	await page.getByRole('link', { name: 'Process', exact: true }).click();

	await expect(page.getByText('New order has been successfully added.', { exact: true })).toBeVisible();
	await page.getByRole('link', { name: 'View all orders', exact: true }).click();

	const createdOrder = page.getByRole('row').filter({ hasText: uniqueCustomerName });
	await expect(createdOrder).toBeVisible();
	await expect(createdOrder).toContainText('MyMoney');
	await expect(createdOrder).toContainText('1');
});
