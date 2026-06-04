# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Codegen.spec.ts >> test2
- Location: tests\Codegen.spec.ts:20:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('textbox', { name: 'Enter ' }) resolved to 2 elements:
    1) <input type="tel" id="phone" class="form-control" placeholder="Enter phone number"/> aka getByRole('textbox', { name: 'Enter phone number' })
    2) <input required="" type="email" id="emailAddress" name="emailAddress" class="form-control" placeholder="Enter email" aria-describedby="emailHelp"/> aka getByRole('textbox', { name: 'Enter email' })

Call log:
  - waiting for getByRole('textbox', { name: 'Enter ' })

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - heading "QA Practice" [level=3] [ref=e5]:
      - link "QA Practice" [ref=e6] [cursor=pointer]:
        - /url: /
    - list [ref=e7]:
      - listitem [ref=e8]:
        - link "Ecommerce - Login, Add to Cart, Submit order, Logout" [ref=e9] [cursor=pointer]:
          - /url: /auth_ecommerce
      - listitem [ref=e10]:
        - link "Spot the BUGS CHALLENGE" [ref=e11] [cursor=pointer]:
          - /url: /bugs-form
      - listitem [ref=e12]:
        - link "GraphQL Testing" [ref=e13] [cursor=pointer]:
          - /url: /graphql-testing
      - listitem [ref=e14]:
        - link "API Testing" [ref=e15] [cursor=pointer]:
          - /url: /api-testing
      - listitem [ref=e16]:
        - link "Products List - Shop" [ref=e17] [cursor=pointer]:
          - /url: /products_list
      - listitem [ref=e18]:
        - link "Intercept API Request" [ref=e19] [cursor=pointer]:
          - /url: /fetch-api
      - listitem [ref=e20]:
        - link "Visual Testing - GIF Page" [ref=e21] [cursor=pointer]:
          - /url: /visual
      - listitem [ref=e22]:
        - link "Forms" [ref=e23] [cursor=pointer]:
          - /url: "#homeSubmenu"
      - listitem [ref=e24]:
        - link "Buttons" [ref=e25] [cursor=pointer]:
          - /url: "#pageSubmenu"
      - listitem [ref=e26]:
        - link "New Tab / Window" [ref=e27] [cursor=pointer]:
          - /url: "#browserSubmenu"
      - listitem [ref=e28]:
        - link "Btn actions" [ref=e29] [cursor=pointer]:
          - /url: "#actionsSubmenu"
      - listitem [ref=e30]:
        - link "Tables" [ref=e31] [cursor=pointer]:
          - /url: "#tables"
      - listitem [ref=e32]:
        - link "Dropdowns" [ref=e33] [cursor=pointer]:
          - /url: /dropdowns
      - listitem [ref=e34]:
        - link "Iframes" [ref=e35] [cursor=pointer]:
          - /url: /iframe
      - listitem [ref=e36]:
        - link "Alerts" [ref=e37] [cursor=pointer]:
          - /url: /alerts
      - listitem [ref=e38]:
        - link "File Upload" [ref=e39] [cursor=pointer]:
          - /url: /file-upload
      - listitem [ref=e40]:
        - link "Date Pickers" [ref=e41] [cursor=pointer]:
          - /url: /calendar
      - listitem [ref=e42]:
        - link "Loader" [ref=e43] [cursor=pointer]:
          - /url: /loader
      - listitem [ref=e44]:
        - link "Pagination" [ref=e45] [cursor=pointer]:
          - /url: /pagination
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link "RV - Website" [ref=e48] [cursor=pointer]:
          - /url: https://razvanvancea.ro/
      - listitem [ref=e49]:
        - link "Let's connect - LinkedIn" [ref=e50] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/razvanvancea/
      - listitem [ref=e51]:
        - link "Learn with RV - YouTube" [ref=e52] [cursor=pointer]:
          - /url: https://youtube.com/learnwithrv
  - generic [ref=e53]:
    - navigation [ref=e54]:
      - generic [ref=e55]:
        - button [ref=e56] [cursor=pointer]
        - list [ref=e61]:
          - listitem [ref=e62]:
            - link "Home" [ref=e63] [cursor=pointer]:
              - /url: /
          - listitem [ref=e64]:
            - link "Contact" [ref=e65] [cursor=pointer]:
              - /url: /contact-us
    - heading "Register Form" [level=2] [ref=e66]
    - generic [ref=e67]:
      - generic [ref=e68]:
        - generic [ref=e69]: First Name
        - textbox "First Name" [ref=e70]:
          - /placeholder: Enter first name
          - text: Ranga
      - generic [ref=e71]:
        - generic [ref=e72]: Last Name
        - textbox "Last Name Phone number Country" [ref=e73]:
          - /placeholder: Enter last name
          - text: Akhi
      - generic [ref=e74]:
        - generic [ref=e75]: Phone number
        - textbox "Enter phone number" [active] [ref=e76]: "345789087"
      - generic [ref=e77]:
        - generic [ref=e78]: Country
        - combobox [ref=e79]:
          - option "Select a country..."
          - option "Afghanistan"
          - option "Albania"
          - option "Algeria"
          - option "American Samoa"
          - option "Andorra"
          - option "Angola"
          - option "Anguilla"
          - option "Antigua & Barbuda"
          - option "Argentina" [selected]
          - option "Armenia"
          - option "Aruba"
          - option "Australia"
          - option "Austria"
          - option "Azerbaijan"
          - option "Bahamas"
          - option "Bahrain"
          - option "Bangladesh"
          - option "Barbados"
          - option "Belarus"
          - option "Belgium"
          - option "Belize"
          - option "Benin"
          - option "Bermuda"
          - option "Bhutan"
          - option "Bolivia"
          - option "Bonaire"
          - option "Bosnia & Herzegovina"
          - option "Botswana"
          - option "Brazil"
          - option "British Indian Ocean Ter"
          - option "Brunei"
          - option "Bulgaria"
          - option "Burkina Faso"
          - option "Burundi"
          - option "Cambodia"
          - option "Cameroon"
          - option "Canada"
          - option "Canary Islands"
          - option "Cape Verde"
          - option "Cayman Islands"
          - option "Central African Republic"
          - option "Chad"
          - option "Channel Islands"
          - option "Chile"
          - option "China"
          - option "Christmas Island"
          - option "Cocos Island"
          - option "Colombia"
          - option "Comoros"
          - option "Congo"
          - option "Cook Islands"
          - option "Costa Rica"
          - option "Cote DIvoire"
          - option "Croatia"
          - option "Cuba"
          - option "Curacao"
          - option "Cyprus"
          - option "Czech Republic"
          - option "Denmark"
          - option "Djibouti"
          - option "Dominica"
          - option "Dominican Republic"
          - option "East Timor"
          - option "Ecuador"
          - option "Egypt"
          - option "El Salvador"
          - option "Equatorial Guinea"
          - option "Eritrea"
          - option "Estonia"
          - option "Ethiopia"
          - option "Falkland Islands"
          - option "Faroe Islands"
          - option "Fiji"
          - option "Finland"
          - option "France"
          - option "French Guiana"
          - option "French Polynesia"
          - option "French Southern Ter"
          - option "Gabon"
          - option "Gambia"
          - option "Georgia"
          - option "Germany"
          - option "Ghana"
          - option "Gibraltar"
          - option "Great Britain"
          - option "Greece"
          - option "Greenland"
          - option "Grenada"
          - option "Guadeloupe"
          - option "Guam"
          - option "Guatemala"
          - option "Guinea"
          - option "Guyana"
          - option "Haiti"
          - option "Hawaii"
          - option "Honduras"
          - option "Hong Kong"
          - option "Hungary"
          - option "Iceland"
          - option "Indonesia"
          - option "India"
          - option "Iran"
          - option "Iraq"
          - option "Ireland"
          - option "Isle of Man"
          - option "Israel"
          - option "Italy"
          - option "Jamaica"
          - option "Japan"
          - option "Jordan"
          - option "Kazakhstan"
          - option "Kenya"
          - option "Kiribati"
          - option "Korea North"
          - option "Korea South"
          - option "Kuwait"
          - option "Kyrgyzstan"
          - option "Laos"
          - option "Latvia"
          - option "Lebanon"
          - option "Lesotho"
          - option "Liberia"
          - option "Libya"
          - option "Liechtenstein"
          - option "Lithuania"
          - option "Luxembourg"
          - option "Macau"
          - option "Macedonia"
          - option "Madagascar"
          - option "Malaysia"
          - option "Malawi"
          - option "Maldives"
          - option "Mali"
          - option "Malta"
          - option "Marshall Islands"
          - option "Martinique"
          - option "Mauritania"
          - option "Mauritius"
          - option "Mayotte"
          - option "Mexico"
          - option "Midway Islands"
          - option "Moldova"
          - option "Monaco"
          - option "Mongolia"
          - option "Montserrat"
          - option "Morocco"
          - option "Mozambique"
          - option "Myanmar"
          - option "Nambia"
          - option "Nauru"
          - option "Nepal"
          - option "Netherland Antilles"
          - option "Netherlands (Holland, Europe)"
          - option "Nevis"
          - option "New Caledonia"
          - option "New Zealand"
          - option "Nicaragua"
          - option "Niger"
          - option "Nigeria"
          - option "Niue"
          - option "Norfolk Island"
          - option "Norway"
          - option "Oman"
          - option "Pakistan"
          - option "Palau Island"
          - option "Palestine"
          - option "Panama"
          - option "Papua New Guinea"
          - option "Paraguay"
          - option "Peru"
          - option "Philippines"
          - option "Pitcairn Island"
          - option "Poland"
          - option "Portugal"
          - option "Puerto Rico"
          - option "Qatar"
          - option "Republic of Montenegro"
          - option "Republic of Serbia"
          - option "Reunion"
          - option "Romania"
          - option "Russia"
          - option "Rwanda"
          - option "St Barthelemy"
          - option "St Eustatius"
          - option "St Helena"
          - option "St Kitts-Nevis"
          - option "St Lucia"
          - option "St Maarten"
          - option "St Pierre & Miquelon"
          - option "St Vincent & Grenadines"
          - option "Saipan"
          - option "Samoa"
          - option "Samoa American"
          - option "San Marino"
          - option "Sao Tome & Principe"
          - option "Saudi Arabia"
          - option "Senegal"
          - option "Seychelles"
          - option "Sierra Leone"
          - option "Singapore"
          - option "Slovakia"
          - option "Slovenia"
          - option "Solomon Islands"
          - option "Somalia"
          - option "South Africa"
          - option "Spain"
          - option "Sri Lanka"
          - option "Sudan"
          - option "Suriname"
          - option "Swaziland"
          - option "Sweden"
          - option "Switzerland"
          - option "Syria"
          - option "Tahiti"
          - option "Taiwan"
          - option "Tajikistan"
          - option "Tanzania"
          - option "Thailand"
          - option "Togo"
          - option "Tokelau"
          - option "Tonga"
          - option "Trinidad & Tobago"
          - option "Tunisia"
          - option "Turkey"
          - option "Turkmenistan"
          - option "Turks & Caicos Is"
          - option "Tuvalu"
          - option "Uganda"
          - option "United Kingdom"
          - option "Ukraine"
          - option "United Arab Emirates"
          - option "United States of America"
          - option "Uruguay"
          - option "Uzbekistan"
          - option "Vanuatu"
          - option "Vatican City State"
          - option "Venezuela"
          - option "Vietnam"
          - option "Virgin Islands (Brit)"
          - option "Virgin Islands (USA)"
          - option "Wake Island"
          - option "Wallis & Futana Is"
          - option "Yemen"
          - option "Zaire"
          - option "Zambia"
          - option "Zimbabwe"
      - generic [ref=e80]:
        - generic [ref=e81]: Email address *
        - textbox "Enter email" [ref=e82]
        - generic [ref=e83]: We'll never share your email with anyone else.
      - generic [ref=e84]:
        - generic [ref=e85]: Password *
        - textbox "Password" [ref=e86]
      - generic [ref=e87]:
        - checkbox "I agree with the terms and conditions" [ref=e88]
        - generic [ref=e89]: I agree with the terms and conditions
      - button "Register" [ref=e90] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test1', async ({ page }) => {
  4  |   await page.locator('body').click();
  5  |   await page.goto('http://orangehrm.qedgetech.com/symfony/web/index.php/auth/login');
  6  |   await page.locator('#txtUsername').fill('Admin');
  7  |   await expect(page.locator('#txtUsername')).toHaveValue('Admin');
  8  |   await page.locator('#txtPassword').fill('Qedge123!@#');
  9  |   await expect(page.locator('#txtUsername')).toHaveValue('Qedge123!@#');
  10 |   await page.getByRole('button', { name: 'LOGIN', exact: true }).click();
  11 |   await expect(page.getByRole('heading')).toContainText('Dashboard');
  12 |   await page.getByRole('link', { name: 'PIM' }).click();
  13 |   await page.getByRole('button', { name: 'Add' }).click();
  14 |    await page.locator('#firstName').fill('Akhilesh');
  15 |    await page.locator('#middleName').fill('Testing');
  16 |  await page.locator('#lastName').fill('Ranga');
  17 |   await page.getByRole('button', { name: 'Save' }).click();
  18 |   await expect(page.getByRole('heading', { name: 'Akhilesh Testing Ranga' })).toBeVisible();
  19 | });
  20 | test('test2', async ({ page }) => {
  21 |   await page.goto('https://qa-practice.netlify.app/register')
  22 |   await page.locator('body').click();
  23 |  
  24 |   await page.getByRole('textbox', { name: 'First Name' }).fill('Ranga');
  25 |   await expect(page.getByRole('textbox', { name: 'First Name' })).toHaveValue('Ranga');
  26 |   await page.getByRole('textbox', { name: 'Last Name Phone number Country' }).click();
  27 |   await page.getByRole('textbox', { name: 'Last Name Phone number Country' }).fill('Akhi');
  28 |   await expect(page.getByRole('textbox', { name: 'Last Name Phone number Country' })).toHaveValue('Akhi');
  29 |   await page.getByRole('textbox', { name: 'Enter phone number' }).click();
  30 |   await page.getByRole('textbox', { name: 'Enter phone number' }).fill('345789087');
  31 |   await expect(page.getByRole('textbox', { name: 'Enter phone number' })).toHaveValue('345789087');
  32 |   await page.locator('#countries_dropdown_menu').selectOption('Argentina');
> 33 |   await page.getByRole('textbox', { name: 'Enter ' }).click();
     |                                                       ^ Error: locator.click: Error: strict mode violation: getByRole('textbox', { name: 'Enter ' }) resolved to 2 elements:
  34 |   await page.getByRole('textbox', { name: 'Enter email' }).fill('ameerpet@3456');
  35 |   await page.getByRole('textbox', { name: 'Password' }).click();
  36 |   await page.getByRole('textbox', { name: 'Password' }).fill('test@gmail.com');
  37 |   await page.getByRole('checkbox', { name: 'I agree with the terms and' }).check();
  38 |   await page.getByRole('button', { name: 'Register' }).click();
  39 | });
```