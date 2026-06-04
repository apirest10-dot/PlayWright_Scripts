# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Codegen.spec.ts >> test1
- Location: tests\Codegen.spec.ts:3:5

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  locator('#txtUsername')
Expected: "Qedge123!@#"
Received: "Admin"
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" with timeout 5000ms
  - waiting for locator('#txtUsername')
    9 × locator resolved to <input type="text" id="txtUsername" name="txtUsername"/>
      - unexpected value "Admin"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - textbox [ref=e5]
  - generic [ref=e6]:
    - img [ref=e8]
    - generic [ref=e9]:
      - img [ref=e11]
      - generic [ref=e39]:
        - generic [ref=e40]: LOGIN Panel
        - textbox [ref=e42]: Admin
        - textbox [active] [ref=e44]: Qedge123!@#
        - generic [ref=e46]:
          - button "LOGIN" [ref=e47] [cursor=pointer]
          - link "Forgot your password?" [ref=e49] [cursor=pointer]:
            - /url: /symfony/web/index.php/auth/requestPasswordResetCode
  - generic [ref=e52]:
    - text: "Alternative Login :"
    - combobox [ref=e53]:
      - option "-- Select --" [selected]
    - button "Login" [disabled] [ref=e54]
  - generic [ref=e55]:
    - generic [ref=e56]:
      - text: OrangeHRM 4.10.1
      - text: © 2005 - 2026
      - link "OrangeHRM, Inc" [ref=e57] [cursor=pointer]:
        - /url: http://www.orangehrm.com
      - text: . All rights reserved.
    - generic [ref=e58]:
      - link "LinkedIn OrangeHRM group" [ref=e59] [cursor=pointer]:
        - /url: http://www.linkedin.com/groups?home=&gid=891077
        - img "LinkedIn OrangeHRM group" [ref=e60]
      - link "OrangeHRM on Facebook" [ref=e61] [cursor=pointer]:
        - /url: http://www.facebook.com/OrangeHRM
        - img "OrangeHRM on Facebook" [ref=e62]
      - link "OrangeHRM on twitter" [ref=e63] [cursor=pointer]:
        - /url: http://twitter.com/orangehrm
        - img "OrangeHRM on twitter" [ref=e64]
      - link "OrangeHRM on youtube" [ref=e65] [cursor=pointer]:
        - /url: http://www.youtube.com/orangehrm
        - img "OrangeHRM on youtube" [ref=e66]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test1', async ({ page }) => {
  4  |   await page.locator('body').click();
  5  |   await page.goto('http://orangehrm.qedgetech.com/symfony/web/index.php/auth/login');
  6  |   await page.locator('#txtUsername').fill('Admin');
  7  |   await expect(page.locator('#txtUsername')).toHaveValue('Admin');
  8  |   await page.locator('#txtPassword').fill('Qedge123!@#');
> 9  |   await expect(page.locator('#txtUsername')).toHaveValue('Qedge123!@#');
     |                                              ^ Error: expect(locator).toHaveValue(expected) failed
  10 |   await page.getByRole('button', { name: 'LOGIN', exact: true }).click();
  11 |   await expect(page.getByRole('heading')).toContainText('Dashboard');
  12 |   await page.getByRole('link', { name: 'PIM' }).click();
  13 |   await page.getByRole('button', { name: 'Add' }).click();
  14 |    await page.locator('#firstName').fill('Akhilesh');
  15 |    await page.locator('#middleName').fill('Testing');
  16 |  await page.locator('#lastName').fill('Ranga');
  17 |   await page.getByRole('button', { name: 'Save' }).click();
  18 |   await expect(page.getByRole('heading', { name: 'Akhilesh Testing Ranga' })).toBeVisible();
  19 | });
  20 | test('test2', async ({ page }) => {
  21 |   await page.goto('https://qa-practice.netlify.app/register')
  22 |   await page.locator('body').click();
  23 |  
  24 |   await page.getByRole('textbox', { name: 'First Name' }).fill('Ranga');
  25 |   await expect(page.getByRole('textbox', { name: 'First Name' })).toHaveValue('Ranga');
  26 |   await page.getByRole('textbox', { name: 'Last Name Phone number Country' }).click();
  27 |   await page.getByRole('textbox', { name: 'Last Name Phone number Country' }).fill('Akhi');
  28 |   await expect(page.getByRole('textbox', { name: 'Last Name Phone number Country' })).toHaveValue('Akhi');
  29 |   await page.getByRole('textbox', { name: 'Enter phone number' }).click();
  30 |   await page.getByRole('textbox', { name: 'Enter phone number' }).fill('345789087');
  31 |   await expect(page.getByRole('textbox', { name: 'Enter phone number' })).toHaveValue('345789087');
  32 |   await page.locator('#countries_dropdown_menu').selectOption('Argentina');
  33 |   await page.getByRole('textbox', { name: 'Enter email' }).click();
  34 |   await page.getByRole('textbox', { name: 'Enter email' }).fill('ameerpet@3456');
  35 |   await page.getByRole('textbox', { name: 'Password' }).click();
  36 |   await page.getByRole('textbox', { name: 'Password' }).fill('test@gmail.com');
  37 |   await page.getByRole('checkbox', { name: 'I agree with the terms and' }).check();
  38 |   await page.getByRole('button', { name: 'Register' }).click();
  39 | });
```