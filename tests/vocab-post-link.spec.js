// Every vocabulary practice page links once to the "How to learn English vocabulary" post (Shaun, 2026-12-22).
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const POST = 'https://englishonline.training/blog-posts/how-to-learn-english-vocabulary/';
const pages = fs.readdirSync(ROOT).filter((f) => /-vocab(-practice)?\.html$/.test(f)
  || (/-vocabulary\.html$/.test(f) && f !== 'uni-pm-vocabulary.html')   // uni-pm is a timed test
  || f === 'ielts-vocabulary-glossary.html' || f === 'vocab-games.html');

for (const f of pages) {
  test(`${f} links to the vocabulary post`, async ({ page }) => {
    await page.goto('/' + f);
    const link = page.locator(`a[href="${POST}"]`);
    await expect(link).toHaveCount(1);
    await expect(link).toBeVisible();
  });
}
