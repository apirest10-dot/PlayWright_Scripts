# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LinkCount.spec.ts >> No of links counting
- Location: tests\LinkCount.spec.ts:28:5

# Error details

```
Error: locator.getAttribute: Target page, context or browser has been closed
Call log:
  - waiting for locator('a').nth(9)

```

# Test source

```ts
  1  | //navigate to url
  2  | //get all links which are stored in <a> html tag using locator method
  3  | //print no  of links
  4  | 
  5  | import test from "@playwright/test";
  6  | 
  7  | //print eah link text using textcontent or innertext
  8  | test('Counting links',async({page})=>{
  9  |     await page.goto('https://rediff.com')
  10 |     await page.waitForTimeout(3000)
  11 |     //get  all links with locator method
  12 |     const alllinks = page.locator('a')
  13 |     //count all links
  14 |     const countlinks = await alllinks.count()
  15 |     console.log(`No of links are ${countlinks}`)
  16 |     //iterate all links
  17 |     for(let i=0;i<countlinks;i++)
  18 |     {
  19 |         //capture each link text
  20 |         const linktext =await alllinks.nth(i).textContent()
  21 |         console.log("Link name::"+linktext?.trim())
  22 |         //capture each link url
  23 |         const linkurl = await alllinks.nth(i).getAttribute('href')
  24 |         console.log('link url::'+linkurl?.trim())
  25 |     }
  26 | })
  27 | 
  28 | test("No of links counting",async({page})=>{
  29 |     await page.goto('https://naukri.com')
  30 |     await page.waitForTimeout(3000)
  31 |     //get all links with locator method
  32 |     const all_links =  page.locator('a')
  33 |     const count_links =  await all_links.all()
  34 |     console.log('no of links::'+(await count_links).length)
  35 |     for (const element of count_links) {
  36 |         console.log(await element.innerText())
> 37 |         console.log(await element.getAttribute('href'))
     |                                   ^ Error: locator.getAttribute: Target page, context or browser has been closed
  38 | 
  39 |     }
  40 | 
  41 | })
  42 | 
  43 | test('Capture all labels',async({page})=>{
  44 |     await page.goto('https://qa-practice.netlify.app/register')
  45 |     await page.waitForTimeout(3000)
  46 |     //capture all label name form web page
  47 |     const labelNames = await page.locator('#registerForm div label').allTextContents()
  48 |     console.log(labelNames)
  49 | 
  50 | })
```