import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { applyAction, insightPayload } from '../lib/wellness.mjs';
import { readData, updateData } from '../lib/store.mjs';
import { weeklyProgress } from '../lib/dashboard.mjs';

test('check-ins update by date, feedback requires consent, and AI receives numeric data only', () => {
  const input = { action: 'checkin', date: '2026-06-15', energy: 4, sleep: 8, note: 'a private note' };
  const data = applyAction(applyAction(null, input), { ...input, energy: 3 });
  assert.equal(data.entries.length,1);
  assert.equal(data.entries[0].energy,3);
  assert.throws(() => applyAction(data, { ...input, date: '2026-02-31' }));
  assert.throws(() => applyAction(data, { action:'feedback', consent:false }));
  assert.deepEqual(insightPayload(data.entries), { checkIns: 1, energyScoresInOrder: [3], averageSleepHours: 8 });
});

test('the JSON store serializes concurrent updates and deletes only the requested guest', async () => {
  const before = process.cwd();
  const directory = await mkdtemp(join(tmpdir(), 'aarogya-mitra-'));
  process.chdir(directory);
  try {
    await Promise.all([
      ...Array.from({ length: 12 }, () => updateData('guest-1', prev => (prev ?? 0) + 1)),
      updateData('guest-2', () => ({ goal: 'Guest two' })),
    ]);
    assert.equal(await readData('guest-1'), 12);
    assert.equal((await readData('guest-2')).goal, 'Guest two');
    await updateData('guest-1', () => null);
    assert.equal(await readData('guest-1'), null);
    assert.deepEqual(JSON.parse(await readFile('data.json','utf8')), { 'guest-2': { goal: 'Guest two' } });
  } finally {
    process.chdir(before);
    await rm(directory, { recursive: true });
  }
});

test('starter records are labeled, additive and idempotent, and progress uses the last seven days', () => {
  const today = '2026-06-15';
  const seed = { action:'starter', date:today, language:'en' };
  const records = applyAction(null, seed);
  const week = weeklyProgress([...records.entries, { date:'2026-06-08', energy:1 }, { date:'2026-06-16', energy:1 }], today);
  assert.equal(week.completed, 5);
  assert.equal(week.average, 3.8);
  assert.equal(week.days.length, 7);
  assert.equal(records.goal.weeklyTarget, 5);
  assert.equal(records.entries.filter(entry=>entry.starter).length,5);
  assert.equal(records.products.filter(product=>product.starter && product.image).length,3);
  assert.deepEqual(applyAction(records, seed),records);
  const before = applyAction(applyAction(null, { action:'goal', text:'Existing goal', focus:'other' }), {
    action:'checkin', date:today, energy:2, sleep:null, note:'Existing note',
  });
  const merged = applyAction(before,seed);
  assert.deepEqual(merged.goal,before.goal);
  assert.deepEqual(merged.entries[0],before.entries[0]);
  assert.equal(merged.entries.length,6);
  assert.equal(weeklyProgress([], today).completed, 0);
  assert.equal(applyAction(null, { action:'goal', text:'Daily walk', focus:'other' }).goal.weeklyTarget, 4);
  assert.throws(() => applyAction(null, { action:'goal', text:'Daily walk', focus:'other', weeklyTarget:8 }));
});

