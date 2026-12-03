import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { pdfStr } = createRequire(import.meta.url)('../../electron/extract.cjs');

test('PDF 字符串转义 \\r \\b \\f 不再被丢掉', () => {
  assert.equal(pdfStr('a\\rb'), 'a\rb');
  assert.equal(pdfStr('a\\bb'), 'a\bb');
  assert.equal(pdfStr('a\\fb'), 'a\fb');
});
test('\\\\n \\\\t 括号与八进制转义保持原行为', () => {
  assert.equal(pdfStr('a\\nb'), 'a\nb');
  assert.equal(pdfStr('a\\tb'), 'a\tb');
  assert.equal(pdfStr('x\\(y\\)z'), 'x(y)z');
  assert.equal(pdfStr('\\101'), 'A');
  assert.equal(pdfStr('a\\\\b'), 'a\\b');
});
