/*
 * spelling.js — eolSpellingClose(given, key): is `given` the word `key` with a
 * small spelling slip? Shared by exam.js (timed tests, examSpellingOk) and
 * vocab-srs.js (the practice typing round). Both call it only when the student
 * has the dyslexia option on. build-head.js adds this file to every page that
 * loads exam.js or vocab-srs.js, or that calls eolSpellingSlip (below).
 *
 * One slip in a word of 4–6 letters, two in a longer one (a swapped pair counts
 * as one), none in a word under 4 letters.
 * ponytail: edit distance is a heuristic. It can pass a different real word that
 * is close in spelling (dessert / desert). Tests tell the teacher (dyslexia=yes);
 * in practice the student sees the right spelling.
 */
function eolSpellingClose(given, key) {
  var a = String(given || ''), b = String(key || '');
  var max = b.length < 4 ? 0 : b.length <= 6 ? 1 : 2;
  if (!a || Math.abs(a.length - b.length) > max) return false;
  var d = [], i, j;
  for (i = 0; i <= a.length; i++) { d[i] = [i]; }
  for (j = 0; j <= b.length; j++) { d[0][j] = j; }
  for (i = 1; i <= a.length; i++) {
    for (j = 1; j <= b.length; j++) {
      var cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length] <= max;
}

/*
 * eolSpellingSlip(given, keys): on a practice page with "Easier to read" on, does
 * `given` match one of `keys` except for small slips? Returns that key, or ''.
 * For typed VOCABULARY gaps only (Shaun, 2027-01-02: never in grammar gaps).
 * Each word is compared on its own, so a short word (on, up) must be exact. Another
 * form of the right word (reduce / reduced) is a grammar error, so it stays wrong.
 * ponytail: knows regular endings only. Do not use it for a verb with an irregular
 * form close to the key (build / built).
 */
function eolSpellingSlip(given, keys) {
  if (typeof eolDyslexiaOn !== 'function' || !eolDyslexiaOn()) return '';
  function stem(w) { return w.replace(/(?:ing|ed|es|s|d)$/, '').replace(/e$/, ''); }
  var a = String(given || '').toLowerCase().trim().split(/\s+/);
  return keys.filter(function(key) {
    var b = key.toLowerCase().split(/\s+/);
    return a.length === b.length && b.every(function(w, i) {
      return a[i] === w || (stem(a[i]) !== stem(w) && eolSpellingClose(a[i], w));
    });
  })[0] || '';
}
