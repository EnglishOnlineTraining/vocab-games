/*
 * topic-headings.js — the themen/ topics whose headings must name the topic.
 *
 * Tier 10 pilot (docs/seo-backlog.md). AI search engines split a page into
 * chunks and may attach only the nearest headings to each one, so "Beispiele"
 * or "Typische Fehler" on its own says nothing about what the chunk covers.
 * Piloted on passiv and gerund-infinitiv, rolled out to every topic on
 * 2026-12-23 after the Tier 10.7 title test (docs/themen-ai-audit-2026-11.md).
 *
 * Read by build-topic-pages.js (prefixes the template's own H2s) and
 * check-topic-headings.js (fails the build on a heading that doesn't).
 */
module.exports = new Set(require('../data/topics.json').map((t) => t.slug));
