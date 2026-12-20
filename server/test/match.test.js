import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extractSkills, scoreMatch } from '../src/match.js';
import { validateApplication, getStats } from '../src/store.js';

test('extractSkills finds skills and aliases', () => {
  const skills = extractSkills('We need React, NodeJS and Postgres experience.');
  assert.ok(skills.includes('react'));
  assert.ok(skills.includes('node.js'));
  assert.ok(skills.includes('postgresql'));
});

test('scoreMatch reports matched and missing skills', () => {
  const result = scoreMatch(
    'React, JavaScript, Docker and AWS required.',
    'Built React apps with JavaScript.',
  );
  assert.equal(result.score, 50);
  assert.deepEqual(result.matched.sort(), ['javascript', 'react']);
  assert.deepEqual(result.missing.sort(), ['aws', 'docker']);
});

test('scoreMatch handles a job description with no known skills', () => {
  assert.equal(scoreMatch('Great communicator wanted.', 'React developer').score, 0);
});

test('validateApplication requires company and role', () => {
  assert.equal(validateApplication({}).length, 2);
  assert.equal(validateApplication({ company: 'Acme', role: 'SDE' }).length, 0);
  assert.equal(validateApplication({ company: 'Acme', role: 'SDE', status: 'nope' }).length, 1);
});

test('getStats returns pipeline totals', () => {
  const stats = getStats();
  assert.ok(stats.total >= 3);
  assert.ok(stats.responseRate >= 0 && stats.responseRate <= 100);
});
