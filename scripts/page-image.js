/*
 * page-image.js — the content images of a page, for og:image, JSON-LD and the sitemap.
 *
 * A page with a real <img> gets its own 1200x630 share card, og-<page>.jpg
 * (rendered from that image by scripts/build-page-og.js and committed). A page
 * with no <img>, or no rendered card yet, keeps the site-wide og-card.png.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
// Klett material: these pages keep the site card and stay out of the image sitemap (Shaun, 2026-10-23).
const NO_PROMOTE = new Set(['7c-robert-the-bruce.html', '8c-taxi-ride-nyc.html']);
// The main link of a section has its section's card (rendered by build-og-card.js from og-section.html).
// The WordPress pages /business-english/ and /university-english/ use the same cards, from the theme.
const SECTION_CARDS = {
  'ielts-activities.html': { file: 'og-card-ielts.png', alt: 'IELTS Academic: free reading and writing practice. englishonline.training' },
  'uni-activities.html': { file: 'og-card-academic.png', alt: 'Academic English: free practice for essays, data and presentations. englishonline.training' },
  'business-activities.html': { file: 'og-card-business.png', alt: 'Business English: training for teams, free exercises online. englishonline.training' },
};
const attr = (tag, name) => { const m = tag.match(new RegExp('\\s' + name + '="([^"]*)"')); return m ? m[1] : ''; };

// ponytail: regex, not a parser — fine while <img> alt text holds no ">"; check-images.js fails the build on a tag it cannot read.
function pageImages(html) {
  return (html.match(/<img\b[^>]*>/g) || []).map((t) => ({ src: attr(t, 'src'), alt: attr(t, 'alt') }));
}

// First content image decides the card; returns null when the page keeps the site card.
function pageCard(file, html) {
  if (SECTION_CARDS[file]) return SECTION_CARDS[file];
  const first = pageImages(html)[0];
  const card = 'og-' + path.basename(file, '.html') + '.jpg';
  if (!first || !fs.existsSync(path.join(ROOT, card))) return null;
  return { file: card, alt: first.alt };
}

module.exports = { pageImages, pageCard, NO_PROMOTE };
