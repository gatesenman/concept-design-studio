import test from 'node:test';
import assert from 'node:assert/strict';
import { mdToHtml } from '../../src/exporter.ts';

test('连续无序列表项被包进同一个 <ul>', () => {
  const html = mdToHtml('# T\n\n- a\n- b\n\npara\n', 't');
  assert.match(html, /<ul><li>a<\/li><li>b<\/li><\/ul>/);
  assert.equal((html.match(/<ul>/g) || []).length, 1);
});
test('两组列表之间夹段落时各自成 ul', () => {
  const html = mdToHtml('- a\n\npara\n\n- b\n', 't');
  assert.match(html, /<ul><li>a<\/li><\/ul>/);
  assert.match(html, /<ul><li>b<\/li><\/ul>/);
});
test('标题中的 HTML 被转义', () => {
  assert.match(mdToHtml('x', 'A <B> & C'), /<title>A &lt;B&gt; &amp; C<\/title>/);
});
