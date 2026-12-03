import test from 'node:test';
import assert from 'node:assert/strict';
import { friendlyLlmError } from '../../src/llmErrors.ts';

test('因超时中止（信息中带 aborted）应提示连接/超时，而不是「已停止生成」', () => {
  assert.equal(friendlyLlmError(new Error('The operation was aborted due to timeout')), '无法连接模型服务。请检查网络、Base URL，以及本地代理是否放行。');
  assert.match(friendlyLlmError(new Error('connect ETIMEDOUT')), /无法连接模型服务/);
});
test('用户主动停止仍提示已停止生成', () => {
  assert.equal(friendlyLlmError(new Error('已停止')), '已停止生成');
  const e = new Error('The operation was aborted');
  e.name = 'AbortError';
  assert.equal(friendlyLlmError(e), '已停止生成');
});
test('HTTP 401 / 429 仍按状态码提示', () => {
  assert.match(friendlyLlmError(new Error('HTTP 401 Unauthorized')), /API Key 无效/);
  assert.match(friendlyLlmError(new Error('HTTP 429')), /过于频繁/);
});
