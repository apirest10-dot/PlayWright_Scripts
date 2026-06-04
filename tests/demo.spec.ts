import test, { expect } from "@playwright/test";

test('Admin login',async({page})=>{
    await  page.goto('http://orangehrm.qedgetech.com/')
    await page.locator('#txtUsername').fill('Admin');
    await expect(page.locator('#txtUsername')).toHaveValue('Admin');
    await page.locator('#txtPassword').fill('Qedge123!@#');
    await page.getByRole('button', { name: 'LOGIN', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await page.getByRole('link', { name: 'Welcome Suresh' }).click();
    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page.getByText('LOGIN Panel')).toBeVisible();
})