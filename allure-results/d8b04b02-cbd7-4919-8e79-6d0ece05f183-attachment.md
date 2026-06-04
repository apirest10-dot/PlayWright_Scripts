# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demo.spec.ts >> Admin login
- Location: tests\demo.spec.ts:3:5

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('#txtUsername')

```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | 
  3  | test('Admin login',async({page})=>{
> 4  |     await page.locator('#txtUsername').fill('Admin');
     |                                        ^ Error: locator.fill: Target page, context or browser has been closed
  5  |     await expect(page.locator('#txtUsername')).toHaveValue('Admin');
  6  |     await page.locator('#txtPassword').fill('Qedge123!@#');
  7  |     await page.getByRole('button', { name: 'LOGIN', exact: true }).click();
  8  |     await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  9  |     await page.getByRole('link', { name: 'Welcome Suresh' }).click();
  10 |     await page.getByRole('link', { name: 'Logout' }).click();
  11 |     await expect(page.getByText('LOGIN Panel')).toBeVisible();
  12 | })
```