import test, { expect } from "@playwright/test";

test('scrolll to',async({page})=>{
    await page.goto('https://www.flipkart.com/')
    await page.getByText('✕').click()
      await page.waitForTimeout(3000)
    //await page.getByText('About Us').last().click()
    await page.getByText('About Us').scrollIntoViewIfNeeded()
        await page.waitForTimeout(3000)
    //await page.getByText('About Us').last().click()
    await page.waitForTimeout(3000)
    await page.getByText('Mobiles').nth(1).scrollIntoViewIfNeeded()
await page.waitForTimeout(3000)
await page.locator("[aria-label='Press']").scrollIntoViewIfNeeded()
await page.waitForTimeout(3000)
})