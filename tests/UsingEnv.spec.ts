import test from "@playwright/test";

test('Using EnvironmentFile',async({page})=>{
    await page.goto(process.env.BESE_URL!)
    await page.locator(process.env.USER_LOC!).fill(process.env.USER_NAME!)
    await page.locator(process.env.PASS_LOC!).fill(process.env.PASS_WORD!)
    await page.locator(process.env.LOGIN_LOC!).click()
})