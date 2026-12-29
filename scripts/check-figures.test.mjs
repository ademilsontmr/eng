// node --test scripts/check-figures.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { panel } from '../monitor/src/panel.js';
import { compare, csv, degreePages, officialPay } from './check-figures.mjs';

const known = { payYear: 2025, growthYears: [2025, 2035], growth: { 172011: 8.3 }, degrees: { aero: { soc: '172011', cip: '1402' } } };
const degree = (o) => [{ id: 'aero', name: 'Aerospace', pay: 134960, growth: 8, graduatePay: 102411, ...o }];
const pay = (value = 134960, year = 2025) => ({ 172011: { year, value } });
const earnings = { 1402: { 1: 80000, 5: 102411 } }, NOW = new Date('2026-12-29');

test('equal figures give no difference', () => {
  assert.deepEqual(compare(degree(), known, pay(), earnings, NOW), { checked: { pay: 1, growth: 1, graduates: 1 }, differences: [], news: [] });
});
test('each figure that differs is listed with the official one', () => {
  const { differences: d } = compare(degree({ pay: 1000, growth: 9, graduatePay: 5 }), known, pay(), earnings, NOW);
  assert.deepEqual(d.map((x) => [x.site, x.official]), [['$1,000', '$134,960'], ['9%', '8%'], ['$5', '$102,411']]);
});
test('a degree without codes and a figure that left the source are differences', () => {
  assert.equal(compare([{ ...degree()[0], id: 'other' }], known, pay(), earnings, NOW).differences.length, 3);
  assert.equal(compare(degree(), known, pay(), { 1402: {} }, NOW).differences.length, 1);
});
test('new editions are announced', () => {
  assert.match(compare(degree(), known, pay(140000, 2026), earnings, NOW).news[0], /maio de 2026/);
  assert.match(compare(degree(), known, pay(), earnings, new Date('2027-09-16')).news[0], /2026 a 2036/);
  assert.match(compare(degree({ graduatePay: 80000, graduateYears: 1 }), known, pay(), earnings, NOW).news[0], /\$102,411/);
});
test('a source that fails is not taken as a difference', async () => {
  assert.deepEqual(compare(degree(), known, null, null, NOW).differences, []);
  await assert.rejects(officialPay(['172011'], 2026, async () => Response.json({ status: 'REQUEST_NOT_PROCESSED', message: ['limit'] })), /limit/);
  await assert.rejects(officialPay(['172011'], 2026, async () => Response.json({ status: 'REQUEST_SUCCEEDED', Results: { series: [{ seriesID: 'x', data: [] }] } })), /no figures/);
});
test('CSV with commas and quotes', () => assert.deepEqual(csv('1,"a, ""b""",3'), ['1', 'a, "b"', '3']));
test('every degree has its codes and the growth of the official table', () => {
  const real = JSON.parse(readFileSync('scripts/official-figures.json', 'utf8')), degrees = degreePages();
  assert.deepEqual(compare(degrees, real, null, null, NOW).differences, []);
  for (const d of degrees) assert.ok((!d.pay || real.degrees[d.id]?.soc) && (!d.graduatePay || real.degrees[d.id]?.cip), d.id);
});
test('the panel shows the check and turns red', () => {
  const now = Date.parse('2026-12-29T18:00:00Z'), ok = { t: '2026-12-28T11:20:00Z', checked: { pay: 26, growth: 26, graduates: 49 }, differences: [], news: [], errors: [] };
  const show = (figures) => panel({ report: null, home: 200, repo: 'a/b', site: 'https://x.test', now, figures });
  assert.match(show(ok), /26 salários/);
  assert.ok(!/(difere|diferem) da fonte|não terminou|não são conferidos/.test(show(ok)));
  assert.match(show({ ...ok, differences: [{ page: '/x/', name: '<i>A', what: 'x', site: '1', official: '2' }] }), /1 número dos cursos difere/);
  assert.ok(!show({ ...ok, differences: [{ page: '/x/', name: '<i>A', what: 'x', site: '1', official: '2' }] }).includes('<i>A'));
  assert.match(show({ ...ok, errors: ['BLS: limit'] }), /não terminou: BLS: limit/);
  assert.match(show({ ...ok, t: '2026-12-10T11:20:00Z' }), /não são conferidos desde/);
  assert.match(show(null), /ainda não foi feita/);
  assert.match(show({ unread: 'HTTP 500' }), /HTTP 500/);
});
