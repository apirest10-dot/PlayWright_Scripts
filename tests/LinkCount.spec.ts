//navigate to url
//get all links which are stored in <a> html tag using locator method
//print no  of links

import test from "@playwright/test";

//print eah link text using textcontent or innertext
test('Counting links',async({page})=>{
    await page.goto('https://rediff.com')
    await page.waitForTimeout(3000)
    //get  all links with locator method
    const alllinks = page.locator('a')
    //count all links
    const countlinks = await alllinks.count()
    console.log(`No of links are ${countlinks}`)
    //iterate all links
    for(let i=0;i<countlinks;i++)
    {
        //capture each link text
        const linktext =await alllinks.nth(i).textContent()
        console.log("Link name::"+linktext?.trim())
        //capture each link url
        const linkurl = await alllinks.nth(i).getAttribute('href')
        console.log('link url::'+linkurl?.trim())
    }
})

test("No of links counting",async({page})=>{
    await page.goto('https://naukri.com')
    await page.waitForTimeout(3000)
    //get all links with locator method
    const all_links =  page.locator('a')
    const count_links =  await all_links.all()
    console.log('no of links::'+(await count_links).length)
    for (const element of count_links) {
        console.log(await element.innerText())
        console.log(await element.getAttribute('href'))

    }

})

test('Capture all labels',async({page})=>{
    await page.goto('https://qa-practice.netlify.app/register')
    await page.waitForTimeout(3000)
    //capture all label name form web page
    const labelNames = await page.locator('#registerForm div label').allTextContents()
    console.log(labelNames)

})