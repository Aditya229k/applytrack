import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isFollowUpDue, validateApplication } from '../src/store.js';

test('follow-up is due on or before today for active applications', () => {
  assert.equal(isFollowUpDue({ status: 'applied', followUpOn: '2026-12-21' }, '2026-12-21'), true);
  assert.equal(isFollowUpDue({ status: 'interview', followUpOn: '2026-12-20' }, '2026-12-21'), true);
});

test('follow-up is not due when future, unset, or closed', () => {
  assert.equal(isFollowUpDue({ status: 'applied', followUpOn: '2026-12-28' }, '2026-12-21'), false);
  assert.equal(isFollowUpDue({ status: 'applied', followUpOn: '' }, '2026-12-21'), false);
  assert.equal(isFollowUpDue({ status: 'rejected', followUpOn: '2026-12-20' }, '2026-12-21'), false);
});

test('followUpOn must be a YYYY-MM-DD date when provided', () => {
  assert.deepEqual(validateApplication({ company: 'A', role: 'Dev', followUpOn: '21-12-2026' }),
    ['followUpOn must be a YYYY-MM-DD date']);
  assert.deepEqual(validateApplication({ company: 'A', role: 'Dev', followUpOn: '2026-12-21' }), []);
});
