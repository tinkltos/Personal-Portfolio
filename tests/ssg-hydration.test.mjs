/**
 * SSG Hydration tests - verify that pre-rendered HTML hydrates correctly
 * without console errors.
 */
import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:4173';

async function checkHydration(page, locale) {
  const url = `${BASE_URL}/${locale}`;
  console.log(`\n🔍 Testing ${locale} at ${url}`);

  const errors = [];
  const warnings = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    } else if (msg.type() === 'warning') {
      warnings.push(msg.text());
    }
  });

  page.on('pageerror', (err) => {
    errors.push(err.message);
  });

  await page.goto(url, { waitUntil: 'networkidle' });

  // Wait for React to hydrate
  await page.waitForTimeout(1000);

  // Check that main content is present
  const heroTitle = page.locator('#hero-title');
  await expect(heroTitle).toBeVisible();

  const aboutSection = page.locator('#about');
  await expect(aboutSection).toBeVisible();

  const projectsSection = page.locator('#projects');
  await expect(projectsSection).toBeVisible();

  const expertiseSection = page.locator('#expertise');
  await expect(expertiseSection).toBeVisible();

  const experienceSection = page.locator('#experience');
  await expect(experienceSection).toBeVisible();

  const contactSection = page.locator('#contact');
  await expect(contactSection).toBeVisible();

  // Check for hydration mismatch errors
  const hydrationErrors = errors.filter(e =>
    e.includes('hydrat') || e.includes('Hydrat') || e.includes('mismatch') || e.includes('Mismatch')
  );

  if (hydrationErrors.length > 0) {
    console.error(`❌ Hydration errors for ${locale}:`, hydrationErrors);
    throw new Error(`Hydration errors: ${hydrationErrors.join(', ')}`);
  }

  if (errors.length > 0) {
    console.warn(`⚠️  Console errors for ${locale}:`, errors);
  }

  if (warnings.length > 0) {
    console.warn(`⚠️  Console warnings for ${locale}:`, warnings);
  }

  console.log(`✅ ${locale} hydration OK`);
  return true;
}

test.describe('SSG Hydration Tests', () => {
  test('Ukrainian version hydrates without errors', async ({ page }) => {
    await checkHydration(page, 'uk');
  });

  test('English version hydrates without errors', async ({ page }) => {
    await checkHydration(page, 'en');
  });

  test('Root URL serves Ukrainian version', async ({ page }) => {
    const response = await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    expect(response.status()).toBe(200);

    const htmlLang = await page.locator('html').getAttribute('lang');
    expect(htmlLang).toBe('uk');

    const heroTitle = page.locator('#hero-title');
    await expect(heroTitle).toBeVisible();
    await expect(heroTitle).toContainText('Тарас Литвинський');
  });

  test('Language switcher works', async ({ page }) => {
    await page.goto(`${BASE_URL}/uk`, { waitUntil: 'networkidle' });

    // Click language switcher in header
    const langButton = page.locator('button[aria-label*="Мова"], button[aria-label*="Language"]').first();
    await langButton.click();

    // Click English option
    const enOption = page.locator('button[role="radio"]:has-text("English"), button[role="radio"]:has-text("Англійська")').first();
    await enOption.click();

    // Click continue
    const continueBtn = page.locator('button:has-text("Продовжити"), button:has-text("Continue")').first();
    await continueBtn.click();

    // Wait for navigation
    await page.waitForURL('**/en**', { timeout: 5000 });

    const htmlLang = await page.locator('html').getAttribute('lang');
    expect(htmlLang).toBe('en');
  });
});

test.describe('SEO Meta Tags', () => {
  test('Ukrainian page has correct meta tags', async ({ page }) => {
    await page.goto(`${BASE_URL}/uk`, { waitUntil: 'networkidle' });

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe('https://taras.dev/uk');

    const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
    expect(ogTitle).toContain('Тарас Литвинський');

    const ogLocale = await page.locator('meta[property="og:locale"]').getAttribute('content');
    expect(ogLocale).toBe('uk_UA');

    const hreflangUk = await page.locator('link[rel="alternate"][hreflang="uk"]').getAttribute('href');
    expect(hreflangUk).toBe('https://taras.dev/uk');

    const hreflangEn = await page.locator('link[rel="alternate"][hreflang="en"]').getAttribute('href');
    expect(hreflangEn).toBe('https://taras.dev/en');
  });

  test('English page has correct meta tags', async ({ page }) => {
    await page.goto(`${BASE_URL}/en`, { waitUntil: 'networkidle' });

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe('https://taras.dev/en');

    const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
    expect(ogTitle).toContain('Taras Lytvynskyi');

    const ogLocale = await page.locator('meta[property="og:locale"]').getAttribute('content');
    expect(ogLocale).toBe('en_US');
  });
});