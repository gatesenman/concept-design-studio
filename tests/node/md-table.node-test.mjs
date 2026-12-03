import test from 'node:test';
import assert from 'node:assert/strict';
import { toMarkdown, weighted } from '../../src/exporter.ts';

const vision = { problem: '', target: '', vision: '', goals: '', nonGoals: '', metrics: '', constraints: '' };
const base = {
  id: 'p', name: 'Proj', description: '', template: 't', owner: 'o', phase: '发现', createdAt: '2026-01-01', updatedAt: '2026-01-01T00:00:00.000Z',
  vision, stakeholders: [], personas: [], journeys: [], requirements: [], features: [],
  criteria: [], options: [], architecture: '', contextDiagram: '', risks: [], decisions: [], glossary: []
};

test('方案对比表头中的竖线被转义，避免把一列拆成两列', () => {
  const p = { ...base, criteria: [{ id: 'c1', name: '成本|收益', weight: 100 }], options: [{ id: 'o1', name: 'A', desc: '', pros: '', cons: '', scores: { c1: 4 } }] };
  const md = toMarkdown(p);
  assert.match(md, /成本\\\|收益\(100%\)/);
  const header = md.split('\n').find((l) => l.includes('成本'));
  // 表头单元格数：方案 + 1 criterion + 加权得分 = 3
  assert.equal(header.split(' | ').length, 3);
});
test('单元格中的竖线同样转义；加权得分仍按权重计算', () => {
  const p = { ...base, criteria: [{ id: 'c1', name: '成本', weight: 50 }, { id: 'c2', name: '体验', weight: 50 }], options: [{ id: 'o1', name: 'A|B', desc: '', pros: '', cons: '', scores: { c1: 2, c2: 4 } }] };
  const md = toMarkdown(p);
  assert.match(md, /A\\\|B/);
  const { score } = weighted(p)[0];
  assert.equal(score, 3);
});
test('空准则时加权得分不抛错', () => {
  const p = { ...base, options: [{ id: 'o1', name: 'A', desc: '', pros: '', cons: '', scores: {} }] };
  assert.equal(weighted(p)[0].score, 0);
});
