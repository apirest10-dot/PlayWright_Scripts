# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> Register test
- Location: tests\login.spec.ts:15:5

# Error details

```
Test timeout of 6000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Login').nth(8)
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByText('Login').nth(8)

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - link "Flight Reservation" [ref=e4] [cursor=pointer]:
    - /url: https://flights.qedgetech.com/
    - img "Flight Reservation" [ref=e5]
  - generic [ref=e8]:
    - paragraph [ref=e9]: Login
    - generic [ref=e10]:
      - generic [ref=e11]:
        - textbox "Email ID" [ref=e12]
        - generic: ✉
      - generic [ref=e13]:
        - textbox "Password" [ref=e14]
        - generic: 
      - generic [ref=e15]:
        - generic [ref=e16]:
          - text: New Customer?
          - link "Register" [ref=e17] [cursor=pointer]:
            - /url: https://flights.qedgetech.com/register.html
          - text: today.
        - button "Sign In" [ref=e19] [cursor=pointer]
    - link "I forgot my password" [ref=e20] [cursor=pointer]:
      - /url: https://flights.qedgetech.com/forgot_password.html
```

# Test source

```ts
  1  | import test, { expect } from "@playwright/test";
  2  | test.describe.configure({timeout:6000})
  3  | test('Login Test',async({page})=>{
  4  |     //navigate to url
  5  |     await page.goto('http://orangehrm.qedgetech.com/')
  6  |     await page.waitForTimeout(2000)
  7  |     //enter username
  8  |     await page.locator("#txtUsername").nth(0).fill('Admin',{force:true})
  9  |     //enter password
  10 |     await page.locator('#txtPassword').first().fill('Qedge123!@#',{force:true})
  11 |     //click login
  12 |     await page.locator('.button').click({clickCount:1})
  13 | })
  14 | 
  15 | test('Register test',async({page})=>{
  16 |     await page.goto('https://flights.qedgetech.com/')
  17 |     await page.waitForTimeout(2000)
  18 |     //assert login text is visible
> 19 |     await expect(page.getByText('Login').nth(8)).toBeVisible({timeout:10000})
     |                                                  ^ Error: expect(locator).toBeVisible() failed
  20 |     await expect(page.getByText('Login').nth(8)).toBeEnabled()
  21 |     await page.getByText('Register ',{exact:true}).click()
  22 |     await page.getByRole('textbox',{name:'Name',exact:true}).fill('Akhilesh')
  23 |     await page.getByPlaceholder('Contact Number').fill('76554498',{timeout:50000})
  24 |     //await page.waitForTimeout(2000)
  25 |     //await page.getByRole('textbox',{name:'Email',exact:true}).nth(1).fill("Test789876@gmail.com")
  26 |     await page.getByPlaceholder('Email').fill('Test345667@gmail.com')
  27 | 
  28 |     await page.getByPlaceholder('Password').fill('test@!@#')
  29 |     await page.getByRole('combobox').selectOption('Male')
  30 |     await page.waitForTimeout(2000)
  31 |     await page.getByPlaceholder('Date of Birth in DD-MM-YYYY').fill('20-12-1967')
  32 |     await page.getByLabel('By Clicking Register button you agree to the QEdge privacy policy').click()
  33 |     await page.getByRole('button',{name:'Register'}).click()
  34 |     await page.waitForTimeout(2000)
  35 | 
  36 | })
  37 | 
```