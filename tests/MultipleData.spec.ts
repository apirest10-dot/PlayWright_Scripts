import { expect, test } from "@playwright/test";

const loginData = [
    { user: "Admin", pass: "Qedge123!@#" },
    { user: "Ranga", pass: "Qedge123!@#" },
    { user: "Admin", pass: "Qedge" },
    { user: "", pass: "Qedge123!@#" },
    { user: "Admin", pass: "" },
    { user: "Admin", pass: "Qedge123!@#" }
];

// Use (data, index) to track which row we are on
loginData.forEach((data, i) => {
  test(`[${i}] Test Case ${data.user}: Login with user ${data.pass}`, async ({ page }) => {
        // Line 14: Ensure the URL is reachable
        await page.goto('http://orangehrm.qedgetech.com/');
        await page.waitForTimeout(2000)
        const userName = page.locator('input#txtUsername');
        await userName.fill(data.user);
        
        // Use await for inputValue
        const usernameEnter = await userName.inputValue();
        console.log(`Username: ${usernameEnter}`);

        const password = page.locator('input#txtPassword');
        await password.fill(data.pass);
        const passwordEntervalue = await password.inputValue()
        console.log(`password: ${passwordEntervalue}`);
        
        await page.locator('input#btnLogin').click();
        await page.waitForTimeout(2000)

        // Check if login worked
        if (page.url().includes("dashboard")) {
            console.log("Status: Pass");
        } else {
            const errorMsg = await page.locator('span#spanMessage').innerText();
            console.log(`Status: Fail - ${errorMsg}`);
        }
    });
})
// test("Handling multilistbox",async({page})=>{
//     await page.goto('file:///D:/MultiListboxHtmlpage.html')
//     await page.waitForTimeout(3000)
//     //select options using label
//     await page.locator("[name='multiSelection']").selectOption([{label:'brown'},{label:'silver'}])
//  await page.waitForTimeout(3000)
//  //slect options using value
//  await page.locator("[name='multiSelection']").selectOption([{value:'blue'},{value:'white'}])
//   await page.waitForTimeout(3000)
//  //select optins using index
//  await page.locator("[name='multiSelection']").selectOption([{index:3},{index:5},{index:6}])
//   await page.waitForTimeout(3000)
//   //select options using values
//   await page.locator("[name='multiSelection']").selectOption(['black','golden','Red'])
//  await expect(page.locator("[name='multiSelection")).toHaveValues(['black','golden','Red'])
// })