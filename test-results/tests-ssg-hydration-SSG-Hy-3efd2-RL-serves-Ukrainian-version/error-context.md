# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/ssg-hydration.test.mjs >> SSG Hydration Tests >> Root URL serves Ukrainian version
- Location: tests/ssg-hydration.test.mjs:83:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4173/
Call log:
  - navigating to "http://localhost:4173/", waiting until "networkidle"

```

# Test source

```ts
  1   | /**
  2   |  * SSG Hydration tests - verify that pre-rendered HTML hydrates correctly
  3   |  * without console errors.
  4   |  */
  5   | import { test, expect } from '@playwright/test';
  6   | 
  7   | const BASE_URL = 'http://localhost:4173';
  8   | 
  9   | async function checkHydration(page, locale) {
  10  |   const url = `${BASE_URL}/${locale}`;
  11  |   console.log(`\n🔍 Testing ${locale} at ${url}`);
  12  | 
  13  |   const errors = [];
  14  |   const warnings = [];
  15  | 
  16  |   page.on('console', (msg) => {
  17  |     if (msg.type() === 'error') {
  18  |       errors.push(msg.text());
  19  |     } else if (msg.type() === 'warning') {
  20  |       warnings.push(msg.text());
  21  |     }
  22  |   });
  23  | 
  24  |   page.on('pageerror', (err) => {
  25  |     errors.push(err.message);
  26  |   });
  27  | 
  28  |   await page.goto(url, { waitUntil: 'networkidle' });
  29  | 
  30  |   // Wait for React to hydrate
  31  |   await page.waitForTimeout(1000);
  32  | 
  33  |   // Check that main content is present
  34  |   const heroTitle = page.locator('#hero-title');
  35  |   await expect(heroTitle).toBeVisible();
  36  | 
  37  |   const aboutSection = page.locator('#about');
  38  |   await expect(aboutSection).toBeVisible();
  39  | 
  40  |   const projectsSection = page.locator('#projects');
  41  |   await expect(projectsSection).toBeVisible();
  42  | 
  43  |   const expertiseSection = page.locator('#expertise');
  44  |   await expect(expertiseSection).toBeVisible();
  45  | 
  46  |   const experienceSection = page.locator('#experience');
  47  |   await expect(experienceSection).toBeVisible();
  48  | 
  49  |   const contactSection = page.locator('#contact');
  50  |   await expect(contactSection).toBeVisible();
  51  | 
  52  |   // Check for hydration mismatch errors
  53  |   const hydrationErrors = errors.filter(e =>
  54  |     e.includes('hydrat') || e.includes('Hydrat') || e.includes('mismatch') || e.includes('Mismatch')
  55  |   );
  56  | 
  57  |   if (hydrationErrors.length > 0) {
  58  |     console.error(`❌ Hydration errors for ${locale}:`, hydrationErrors);
  59  |     throw new Error(`Hydration errors: ${hydrationErrors.join(', ')}`);
  60  |   }
  61  | 
  62  |   if (errors.length > 0) {
  63  |     console.warn(`⚠️  Console errors for ${locale}:`, errors);
  64  |   }
  65  | 
  66  |   if (warnings.length > 0) {
  67  |     console.warn(`⚠️  Console warnings for ${locale}:`, warnings);
  68  |   }
  69  | 
  70  |   console.log(`✅ ${locale} hydration OK`);
  71  |   return true;
  72  | }
  73  | 
  74  | test.describe('SSG Hydration Tests', () => {
  75  |   test('Ukrainian version hydrates without errors', async ({ page }) => {
  76  |     await checkHydration(page, 'uk');
  77  |   });
  78  | 
  79  |   test('English version hydrates without errors', async ({ page }) => {
  80  |     await checkHydration(page, 'en');
  81  |   });
  82  | 
  83  |   test('Root URL serves Ukrainian version', async ({ page }) => {
> 84  |     const response = await page.goto(BASE_URL, { waitUntil: 'networkidle' });
      |                                 ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4173/
  85  |     expect(response.status()).toBe(200);
  86  | 
  87  |     const htmlLang = await page.locator('html').getAttribute('lang');
  88  |     expect(htmlLang).toBe('uk');
  89  | 
  90  |     const heroTitle = page.locator('#hero-title');
  91  |     await expect(heroTitle).toBeVisible();
  92  |     await expect(heroTitle).toContainText('Тарас Литвинський');
  93  |   });
  94  | 
  95  |   test('Language switcher works', async ({ page }) => {
  96  |     await page.goto(`${BASE_URL}/uk`, { waitUntil: 'networkidle' });
  97  | 
  98  |     // Click language switcher in header
  99  |     const langButton = page.locator('button[aria-label*="Мова"], button[aria-label*="Language"]').first();
  100 |     await langButton.click();
  101 | 
  102 |     // Click English option
  103 |     const enOption = page.locator('button[role="radio"]:has-text("English"), button[role="radio"]:has-text("Англійська")').first();
  104 |     await enOption.click();
  105 | 
  106 |     // Click continue
  107 |     const continueBtn = page.locator('button:has-text("Продовжити"), button:has-text("Continue")').first();
  108 |     await continueBtn.click();
  109 | 
  110 |     // Wait for navigation
  111 |     await page.waitForURL('**/en**', { timeout: 5000 });
  112 | 
  113 |     const htmlLang = await page.locator('html').getAttribute('lang');
  114 |     expect(htmlLang).toBe('en');
  115 |   });
  116 | });
  117 | 
  118 | test.describe('SEO Meta Tags', () => {
  119 |   test('Ukrainian page has correct meta tags', async ({ page }) => {
  120 |     await page.goto(`${BASE_URL}/uk`, { waitUntil: 'networkidle' });
  121 | 
  122 |     const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
  123 |     expect(canonical).toBe('https://taras.dev/uk');
  124 | 
  125 |     const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
  126 |     expect(ogTitle).toContain('Тарас Литвинський');
  127 | 
  128 |     const ogLocale = await page.locator('meta[property="og:locale"]').getAttribute('content');
  129 |     expect(ogLocale).toBe('uk_UA');
  130 | 
  131 |     const hreflangUk = await page.locator('link[rel="alternate"][hreflang="uk"]').getAttribute('href');
  132 |     expect(hreflangUk).toBe('https://taras.dev/uk');
  133 | 
  134 |     const hreflangEn = await page.locator('link[rel="alternate"][hreflang="en"]').getAttribute('href');
  135 |     expect(hreflangEn).toBe('https://taras.dev/en');
  136 |   });
  137 | 
  138 |   test('English page has correct meta tags', async ({ page }) => {
  139 |     await page.goto(`${BASE_URL}/en`, { waitUntil: 'networkidle' });
  140 | 
  141 |     const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
  142 |     expect(canonical).toBe('https://taras.dev/en');
  143 | 
  144 |     const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
  145 |     expect(ogTitle).toContain('Taras Lytvynskyi');
  146 | 
  147 |     const ogLocale = await page.locator('meta[property="og:locale"]').getAttribute('content');
  148 |     expect(ogLocale).toBe('en_US');
  149 |   });
  150 | });
```