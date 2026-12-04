// Click-to-load YouTube block (data/videos.json): nothing contacts YouTube before
// the visitor presses play, and the page's VideoObject matches the video shown.
const { test, expect } = require('@playwright/test');

test('video loads from youtube-nocookie only after play', async ({ page }) => {
  const youtube = [];
  await page.route(/youtube|ytimg|googlevideo/, (route) => { youtube.push(route.request().url()); route.abort(); });
  await page.goto('/ielts-reading-true-false-not-given.html');

  const block = page.locator('#eol-video');
  await expect(block).toContainText('Watch how it works (1:28)');
  await expect(block.locator('iframe')).toHaveCount(0);
  expect(youtube).toEqual([]);

  const ld = await page.$$eval('script[type="application/ld+json"]', (n) => n.map((x) => x.textContent).join('\n'));
  expect(ld).toContain('"@type":"VideoObject"');
  expect(ld).toContain('"embedUrl":"https://www.youtube-nocookie.com/embed/V4-xFaIOY5c"');

  await block.getByRole('button', { name: 'Play the video' }).click();
  const frame = block.locator('iframe');
  await expect(frame).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\/V4-xFaIOY5c\?/);
  await expect(frame).toHaveAttribute('title', 'IELTS Reading: True, False or Not Given? Practice with me');
  expect(youtube.every((u) => new URL(u).hostname === 'www.youtube-nocookie.com')).toBe(true);
});
