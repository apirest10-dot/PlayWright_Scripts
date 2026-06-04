import test, { expect } from "@playwright/test";

// test('Counting items in multilistbox',async({page})=>{
//     await page.goto('file:///D:/MultiListboxHtmlpage.html')
//     const multilistbox = page.locator("select[name='multiSelection']")
//     //get all options from listbox
//     const alloptions = multilistbox.locator('option')
//     const alltextoption = await alloptions.allInnerTexts()
//     console.log("No of options  "+alltextoption.length)
//     for (const element of alltextoption) {
//         console.log(element)

//     }

// })
test("Handling Gmail Help, Terms, and Privacy tabs", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // Navigate to Gmail login or footer area where these links exist
    await page.goto("https://gmail.com");

    // 1. Open and capture the Help tab
    const [helpPage] = await Promise.all([
        context.waitForEvent("page"), // Waits for a new tab to open in the context
        page.locator("a[target='_blank']").nth(1).click()
    ]);

    // 2. Open and capture the Privacy tab
    const [privacyPage] = await Promise.all([
        context.waitForEvent("page"),
        page.getByText('Privacy', {exact: true }).nth(0).click()
    ]);

    // 3. Open and capture the Terms tab
    const [termsPage] = await Promise.all([
        context.waitForEvent("page"),
        page.getByText('Terms', {exact: true }).click()
    ]);

    // Interact with the Privacy tab specifically
    await privacyPage.bringToFront();
    console.log("Privacy Title:", await privacyPage.title());
    
    // Interact with the Help tab
    await helpPage.bringToFront();
    await expect(helpPage).toHaveURL(/google.com/);

    // Switch back to the original Gmail page
    await page.bringToFront();
    await expect(page).toHaveTitle(/Gmail/);
});
