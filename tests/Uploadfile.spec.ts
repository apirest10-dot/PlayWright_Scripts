import test, { expect } from "@playwright/test";
import path from "path";
//upload single file
test('Upload file',async({page})=>{
    //store file into one varibale
    let filepath= path.join(__dirname,"../TestData/Loginpage.PNG")
    await page.goto('https://qa-practice.netlify.app/file-upload')
    await page.waitForTimeout(2000)
    await page.locator('#file_upload').setInputFiles(filepath)
    await page.waitForTimeout(2000)
    await page.locator("button[type='submit']").click()
    await expect.soft(page.locator('div#file_upload_response')).toContainText('uploaded')
    const message = await  page.locator("div#file_upload_response").textContent()
    console.log(message)
await page.waitForTimeout(4000)
   })
//upload multiple files
test('Multiple file',async({page})=>{
    //store multiple file
    let filepath1 = path.join(__dirname,'../TestData/Loginpage.PNG')
    let filepath2 = path.join(__dirname,'../TestData/Filter.PNG')
    let filepath3 = path.join(__dirname,'../TestData/install.txt')
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
    await page.waitForTimeout(3000)
    await page.locator('#filesToUpload').setInputFiles([filepath1,filepath2,filepath3])
    await expect.soft(page.getByText('Files You Selected:')).toContainText('Files You Selected')
   let filepath =await page.locator('ul#fileList li').allInnerTexts()
console.log(filepath)
await page.waitForTimeout(4000)
})