# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Hook3.spec.ts >> leave Test
- Location: tests\Hook3.spec.ts:21:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('#menu_leave_viewLeaveModule')

```

# Test source

```ts
  1  | import test from "@playwright/test";
  2  | 
  3  | test.beforeAll(async({browser})=>{
  4  |     //browser = await chromium.launch(); 
  5  |     const context = await browser.newContext();      
  6  |     const page = await context.newPage();        
  7  |     await page.goto('http://orangehrm.qedgetech.com/')
  8  |     await page.locator('#txtUsername').fill('Admin')
  9  |     await page.locator('#txtPassword').fill('Qedge123!@#')
  10 |     await page.locator('#btnLogin').click()
  11 |     console.log('Running in BeforeEach')
  12 | })
  13 | test('Admin Test',async({page})=>{
  14 |     await page.locator('#menu_admin_viewAdminModule').click()
  15 |     console.log("Executing AdminTest")
  16 | })
  17 | test('Pim Test',async({page})=>{
  18 |     await page.locator('#menu_pim_viewPimModule').click()
  19 |     console.log("Executing PimTest")
  20 | })
  21 | test('leave Test',async({page})=>{
> 22 |     await page.locator('#menu_leave_viewLeaveModule').click()
     |                                                       ^ Error: locator.click: Target page, context or browser has been closed
  23 |     console.log("Executing LeaveTest")
  24 | })
  25 | test.afterAll(async({browser})=>{
  26 |     browser.close()
  27 |     console.log('Running in AfterEach')
  28 | })
```