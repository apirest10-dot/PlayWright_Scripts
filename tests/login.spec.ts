import test, { expect } from "@playwright/test";
test.describe.configure({timeout:6000})
test('Login Test',async({page})=>{
    //navigate to url
    await page.goto('http://orangehrm.qedgetech.com/')
    await page.waitForTimeout(2000)
    //enter username
    await page.locator("#txtUsername").nth(0).fill('Admin',{force:true})
    //enter password
    await page.locator('#txtPassword').first().fill('Qedge123!@#',{force:true})
    //click login
    await page.locator('.button').click({clickCount:1})
})

test('Register test',async({page})=>{
    await page.goto('https://flights.qedgetech.com/')
    await page.waitForTimeout(2000)
    //assert login text is visible
    await expect(page.getByText('Login').nth(8)).toBeVisible({timeout:10000})
    await expect(page.getByText('Login').nth(8)).toBeEnabled()
    await page.getByText('Register ',{exact:true}).click()
    await page.getByRole('textbox',{name:'Name',exact:true}).fill('Akhilesh')
    await page.getByPlaceholder('Contact Number').fill('76554498',{timeout:50000})
    //await page.waitForTimeout(2000)
    //await page.getByRole('textbox',{name:'Email',exact:true}).nth(1).fill("Test789876@gmail.com")
    await page.getByPlaceholder('Email').fill('Test345667@gmail.com')

    await page.getByPlaceholder('Password').fill('test@!@#')
    await page.getByRole('combobox').selectOption('Male')
    await page.waitForTimeout(2000)
    await page.getByPlaceholder('Date of Birth in DD-MM-YYYY').fill('20-12-1967')
    await page.getByLabel('By Clicking Register button you agree to the QEdge privacy policy').click()
    await page.getByRole('button',{name:'Register'}).click()
    await page.waitForTimeout(2000)

})
