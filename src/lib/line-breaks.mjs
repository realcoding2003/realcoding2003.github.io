// 표 칸과 일본어 제목의 줄바꿈 위치를 빌드 때 정한다. reader.css가 이 둘을 word-break: keep-all로
// 두므로, 일본어는 여기서 넣은 <wbr>에서 줄이 바뀐다. CSS의 word-break: auto-phrase가 같은 일을 하지만
// Chromium 전용이라(WebKit 미지원 2026-12-29 실측, Firefox 미지원 caniuse) 아이폰에서는 효과가 없다.
import { loadDefaultJapaneseParser } from 'budoux';
const parser = loadDefaultJapaneseParser();
/** 앞뒤에서 끊으면 안 되는 조각: HTML 엔티티, 줄바꿈 없는 공백 */
const KEEP = /(&[#\w]+;|\u00a0)/;
const UNIT = /(\d) (?=(?:[km]?g|[kcm]?m[²³]?|m?s|min|h|[KMGT]B|k?W|V|%)(?![\p{L}\p{N}]))/gu;

const words = new Intl.Segmenter('ja', { granularity: 'word' });
/** 이보다 긴 구절은 휴대폰 제목 한 줄(약 12자)이나 표 칸을 넘기 쉬워 낱말 경계에서 더 나눈다. */
const LONG_PHRASE = 8;
const JA = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}ー、・]/u;
/** 앞말에 붙는 조각: 조사·어미(히라가나만)와 한 글자(制作|記, マイ|ロ) */
const TRAILING = /^(?:[\p{Script=Hiragana}ー]+|.)$/u;

/** @param {string} phrase @returns {string[]} */
function splitLong(phrase) {
  if (phrase.length <= LONG_PHRASE) return [phrase];
  const out = [''];
  for (const { segment, isWordLike } of words.segment(phrase)) {
    const prev = out[out.length - 1];
    if (prev && isWordLike && !TRAILING.test(segment) && !/[\d\s（「『【〔(]$/.test(prev) && (JA.test(prev.slice(-1)) || JA.test(segment[0]))) out.push(segment);
    else out[out.length - 1] += segment;
  }
  return out;
}

/** 일본어 문장을 줄바꿈해도 되는 구절로 나눈다. 이어 붙이면 원문과 같다.
 * @param {string} text
 * @returns {string[]} */
export function phrases(text) {
  const out = [''];
  for (const part of text.split(KEEP)) {
    const [first = '', ...rest] = KEEP.test(part) ? [part] : parser.parse(part).flatMap(splitLong);
    out[out.length - 1] += first;
    for (const piece of rest) {
      if (/\w$/.test(out[out.length - 1]) && /^\w/.test(piece)) out[out.length - 1] += piece; // 1080|p
      else out.push(piece);
    }
  }
  return out;
}

/** 태그와 인라인 코드는 그대로 두고 글자 부분만 바꾼다.
 * @param {string} html @param {(text: string) => string} fn */
const mapText = (html, fn) => html.replace(/<code\b[\s\S]*?<\/code>|<[^>]*>|[^<]+/gi, part => part[0] === '<' ? part : fn(part));
/** 칸 안의 긴 코드 이름(tail_write_update)은 _ 뒤에서 끊을 수 있게 한다. 못 끊으면 옆의 설명 칸이 눌린다.
 * @param {string} html */
const codeBreaks = html => html.replace(/<code\b[^>]*>[^<]*/gi, code => code.replace(/_(?=\w)(?![^<]*>)/g, '_<wbr>'));
/** @param {string} text */
const withBreaks = text => phrases(text).join('<wbr>');

/** @param {string} html @param {string} [lang] */
export function lineBreaks(html, lang) {
  const cells = html.replace(/(<(t[hd])\b[^>]*>)([\s\S]*?)(?=<\/\2>)/gi, (_, open, _tag, body) => open + codeBreaks(mapText(body, text => {
    const joined = text.replace(UNIT, '$1\u00a0');
    return lang === 'ja' ? withBreaks(joined) : joined;
  })));
  if (lang !== 'ja') return cells;
  return cells.replace(/(<(h[1-4])\b[^>]*>)([\s\S]*?)(?=<\/\2>)/gi, (_, open, _tag, body) => open + mapText(body, withBreaks));
}
