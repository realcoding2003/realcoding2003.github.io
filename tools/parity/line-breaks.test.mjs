import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lineBreaks, phrases } from '../../src/lib/line-breaks.mjs';
import { enhanceHtml } from '../../src/lib/html-enhance.ts';

test('Japanese phrases never cut a word and lose no text', () => {
  const cases = {
    'マイロもこうなっていたかも': ['マイロも', 'こうなっていたかも'],
    'キーホルダー第2弾、座った3人を': ['キーホルダー第2弾、', '座った', '3人を'],
    'アイスクリームキーホルダー18個': ['アイスクリーム', 'キーホルダー', '18個'],
    '1080p動画': ['1080p動画'],
    '鳥よりタワーが7倍重い理由': ['鳥より', 'タワーが', '7倍重い', '理由'],
  };
  for (const [text, expected] of Object.entries(cases)) {
    assert.deepEqual(phrases(text), expected);
    assert.equal(phrases(text).join(''), text);
  }
  assert.deepEqual(phrases('English title only'), ['English title only']);
  assert.deepEqual(phrases(''), ['']);
});
test('entities, nbsp, attributes and heading code are never broken', () => {
  assert.equal(lineBreaks('<h2 id="鳥よりタワー">鳥よりタワー &amp; <code>鳥よりタワー</code></h2>', 'ja'),
    '<h2 id="鳥よりタワー">鳥より<wbr>タワー &amp; <code>鳥よりタワー</code></h2>');
  assert.doesNotMatch(lineBreaks('<td>この条件では35&nbsp;時間&amp;電力を使いました</td>', 'ja'), /(?:&nbsp;|&|&amp|&amp;)<wbr>/);
});
test('table cells: number and unit stay together in every language, code breaks only after underscores', () => {
  for (const lang of ['ko', 'en', 'ja']) {
    assert.equal(lineBreaks('<td align="right">35 g</td><td>1,726 mm²</td><td>30 m long</td><td>3 models</td>', lang),
      '<td align="right">35\u00a0g</td><td>1,726\u00a0mm²</td><td>30\u00a0m long</td><td>3 models</td>');
    assert.equal(lineBreaks('<td><code class="a_b">tail_update -c 10 MB</code></td><p>35 g <code>a_b</code></p>', lang),
      '<td><code class="a_b">tail_<wbr>update -c 10 MB</code></td><p>35 g <code>a_b</code></p>');
  }
});
test('Korean and English headings are untouched; enhanceHtml applies the page language', async () => {
  const html = '<h2 id="a">鳥よりタワーが重い</h2>';
  assert.equal(await enhanceHtml(html, 'ko'), html); assert.equal(await enhanceHtml(html), html);
  assert.match(await enhanceHtml(html, 'ja'), /<wbr>/);
});
test('reader.css does not let table cells inherit overflow-wrap: anywhere', () => {
  const css = readFileSync('src/styles/reader.css', 'utf8');
  const rule = css.indexOf('.post-content :is(th,td),.page-prose :is(th,td),.post-content :is(th,td) code');
  assert.ok(rule > css.indexOf('.post-content :not(pre) > code'), 'cell rule must follow the inline code rule it overrides');
  assert.match(css.slice(rule), /^[^{]+\{ word-break: keep-all; overflow-wrap: normal; \}/);
});
