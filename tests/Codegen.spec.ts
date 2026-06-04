import { test, expect } from '@playwright/test';

test('test1', async ({ page }) => {
  await page.locator('body').click();
  await page.goto('http://orangehrm.qedgetech.com/symfony/web/index.php/auth/login');
  await page.locator('#txtUsername').fill('Admin');
  await expect(page.locator('#txtUsername')).toHaveValue('Admin');
  await page.locator('#txtPassword').fill('Qedge123!@#');
  await expect(page.locator('#txtUsername')).toHaveValue('Qedge123!@#');
  await page.getByRole('button', { name: 'LOGIN', exact: true }).click();
  await expect(page.getByRole('heading')).toContainText('Dashboard');
  await page.getByRole('link', { name: 'PIM' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
   await page.locator('#firstName').fill('Akhilesh');
   await page.locator('#middleName').fill('Testing');
 await page.locator('#lastName').fill('Ranga');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('heading', { name: 'Akhilesh Testing Ranga' })).toBeVisible();
});
test('test2', async ({ page }) => {
  await page.goto('https://qa-practice.netlify.app/register')
  await page.locator('body').click();
 
  await page.getByRole('textbox', { name: 'First Name' }).fill('Ranga');
  await expect(page.getByRole('textbox', { name: 'First Name' })).toHaveValue('Ranga');
  await page.getByRole('textbox', { name: 'Last Name Phone number Country' }).click();
  await page.getByRole('textbox', { name: 'Last Name Phone number Country' }).fill('Akhi');
  await expect(page.getByRole('textbox', { name: 'Last Name Phone number Country' })).toHaveValue('Akhi');
  await page.getByRole('textbox', { name: 'Enter phone number' }).click();
  await page.getByRole('textbox', { name: 'Enter phone number' }).fill('345789087');
  await expect(page.getByRole('textbox', { name: 'Enter phone number' })).toHaveValue('345789087');
  await page.locator('#countries_dropdown_menu').selectOption('Argentina');
  await page.getByRole('textbox', { name: 'Enter email' }).click();
  await page.getByRole('textbox', { name: 'Enter email' }).fill('ameerpet@3456');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('test@gmail.com');
  await page.getByRole('checkbox', { name: 'I agree with the terms and' }).check();
  await page.getByRole('button', { name: 'Register' }).click();
});