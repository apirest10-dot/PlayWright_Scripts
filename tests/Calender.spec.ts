import test, { expect } from "@playwright/test";

test('Handling Calender',async({page})=>{
    const day = "10"
    const month = "August"
    const year = "2023"
    await page.goto('https://www.hyrtutorials.com/p/calendar-practice.html')
    await page.waitForTimeout(2000)
    await page.locator('img.ui-datepicker-trigger').click()
    const calmonth = page.locator('.ui-datepicker-month')
    const calyear = page.locator('.ui-datepicker-year')
    while((await calyear.textContent()!=year)||(await calmonth.textContent()!=month))
    {
        await page.locator("//span[text()='Prev']").click()

    }
    await page.getByText(day, {exact: true}).last().click()
     await page.waitForTimeout(2000)
    await expect(page.locator("#sixth_date_picker")).toHaveValue(`08/10/2023`)
   await page.waitForTimeout(5000)
   const datevalue = await page.locator('#sixth_date_picker').inputValue()
   console.log(datevalue)

})

test("Calendar handling", async ({page})=>{
    await page.goto("https://www.hyrtutorials.com/p/calendar-practice.html")
    //click calender icon
    await page.locator(".ui-datepicker-trigger").click()
    await page.waitForTimeout(2000)

    const day = "10"
    const month = "August"
    const year = "2024"

    const monthPicker = page.locator(".ui-datepicker-month")
    const yearPicker = page.locator(".ui-datepicker-year")

    // while(!((await yearPicker.textContent()== year) &&  (await monthPicker.textContent()==month))){
    //     await page.getByText("Next").click()
    // }

    while((await yearPicker.textContent()!=year) || (await monthPicker.textContent()!=month)){
        
        await page.locator("//span[text()='Prev']").click()
    }

    await page.getByText(day, {exact: true}).last().click()
     await page.waitForTimeout(2000)
    await expect(page.locator("#sixth_date_picker")).toHaveValue(`08/10/2024`)
   await page.waitForTimeout(5000)
   const datevalue = await page.locator('#sixth_date_picker').inputValue()
   console.log(datevalue)
    
    
})