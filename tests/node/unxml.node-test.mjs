import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { unxml } = createRequire(import.meta.url)('../../electron/extract.cjs');

test('解码十进制与十六进制数字字符引用（docx 常见 &#x2014; 等）', () => {
  assert.equal(unxml('区间&#x2014;结束'), '区间—结束');
  assert.equal(unxml('A&#65;B'), 'AAB');
  assert.equal(unxml('中文&#x4e2d;文'), '中文中文');
});
test('具名实体保持：&amp; &lt; &gt; &quot; &apos;', () => {
  assert.equal(unxml('a &amp; b &lt;c&gt; &quot;q&quot; &apos;x&apos;'), 'a & b <c> "q" \'x\'');
});
test('&amp; 先于数字引用解码，&amp;#65; 保持为字面 &#65;', () => {
  assert.equal(unxml('&amp;#65;'), '&#65;');
});
