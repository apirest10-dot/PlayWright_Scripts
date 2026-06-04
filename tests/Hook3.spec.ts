import test from "@playwright/test";

test.beforeAll(async({browser})=>{
    //browser = await chromium.launch(); 
    const context = await browser.newContext();      
    const page = await context.newPage();        
    await page.goto('http://orangehrm.qedgetech.com/')
    await page.locator('#txtUsername').fill('Admin')
    await page.locator('#txtPassword').fill('Qedge123!@#')
    await page.locator('#btnLogin').click()
    console.log('Running in BeforeEach')
})
test.only('Admin Test',async({page})=>{
    await page.locator('#menu_admin_viewAdminModule').click()
    console.log("Executing AdminTest")
})
test.only('Pim Test',async({page})=>{
    await page.locator('#menu_pim_viewPimModule').click()
    console.log("Executing PimTest")
})
test('leave Test',async({page})=>{
    await page.locator('#menu_leave_viewLeaveModule').click()
    console.log("Executing LeaveTest")
})
test.afterAll(async({browser})=>{
    browser.close()
    console.log('Running in AfterEach')
})