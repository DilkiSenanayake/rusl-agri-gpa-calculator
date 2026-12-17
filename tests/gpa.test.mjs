import test from 'node:test';
import assert from 'node:assert/strict';

import {
  calculateGpaSummary,
  calculateTargetGpa,
  getDegreeStanding,
  GRADE_POINTS,
  marksToGrade,
} from '../src/gpa.js';
import {
  getPresetCourses,
  SPECIALIZATIONS,
} from '../src/curriculum.js';
import {
  DEANS_LIST_CRITERIA,
  GOLD_MEDALS,
  SPECIALIZATION_BENEFITS,
  SPECIALIZATION_PROCESS,
} from '../src/honoursData.js';

test('GRADE_POINTS matches RUSL Faculty of Agriculture Table 8.1', () => {
  assert.equal(GRADE_POINTS['A+'], 4.0);
  assert.equal(GRADE_POINTS['A'], 4.0);
  assert.equal(GRADE_POINTS['A-'], 3.7);
  assert.equal(GRADE_POINTS['B+'], 3.3);
  assert.equal(GRADE_POINTS['B'], 3.0);
  assert.equal(GRADE_POINTS['B-'], 2.7);
  assert.equal(GRADE_POINTS['C+'], 2.3);
  assert.equal(GRADE_POINTS['C'], 2.0);
  assert.equal(GRADE_POINTS['C-'], 1.7);
  assert.equal(GRADE_POINTS['D'], 1.3);
  assert.equal(GRADE_POINTS['F'], 0.0);
  assert.equal(GRADE_POINTS['D+'], undefined);
  assert.equal(GRADE_POINTS['E'], undefined);
});

test('marksToGrade converts percentage marks using final-rounded marks per Section 8.1', () => {
  assert.equal(marksToGrade(85), 'A+');
  assert.equal(marksToGrade(84.6), 'A+');
  assert.equal(marksToGrade(84.4), 'A');
  assert.equal(marksToGrade(78), 'A-');
  assert.equal(marksToGrade(50), 'C');
  assert.equal(marksToGrade(40), 'D');
  assert.equal(marksToGrade(39.4), 'F');
  assert.equal(marksToGrade(''), '');
  assert.equal(marksToGrade(105), '');
  assert.equal(marksToGrade(-1), '');
});

test('calculateGpaSummary excludes Non-GPA (**) modules from GPA but counts earned credits', () => {
  const result = calculateGpaSummary([
    { code: 'ES 1101', credits: 2, grade: 'A', nonGpa: false },
    { code: 'AF 1101', credits: 2, grade: 'B+', nonGpa: false },
    { code: 'EG 1101', credits: 2, grade: 'C', nonGpa: true },
    { code: 'IT 1101', credits: 2, grade: 'F', nonGpa: true },
    { code: 'PS 1101', credits: 2, grade: '', nonGpa: false },
  ]);

  assert.equal(result.gpaModuleCount, 2);
  assert.equal(result.gpaCredits, 4);
  assert.equal(result.earnedCredits, 6);
  assert.equal(result.formattedGpa, '3.65');
  assert.equal(result.hasFailedModule, true);
  assert.equal(result.goldMedalBlockedByAttempt, true);
  assert.equal(result.standing.label, 'Second Class (Upper Division)');
});

test('First Class is blocked when referred/repeated credits exceed 6 (Section 8.3)', () => {
  const allowed = calculateGpaSummary([
    { code: 'PS 3101', credits: 10, grade: 'A+', nonGpa: false },
    { code: 'ES 1101', credits: 6, grade: 'C', repeated: true }, // exactly 6 cr -> allowed
  ]);
  // (40 + 12) / 16 = 3.25 -> let's test >= 3.70 with 6 repeated credits:
  const highAllowed = calculateGpaSummary([
    { code: 'PS 3101', credits: 30, grade: 'A+', nonGpa: false },
    { code: 'ES 1101', credits: 6, grade: 'C', repeated: true },
  ]);
  // (120 + 12) / 36 = 3.666 -> need 40 A+ credits: (160 + 12) / 46 = 3.739
  const firstClassAllowed = calculateGpaSummary([
    { code: 'PS 3101', credits: 40, grade: 'A+', nonGpa: false },
    { code: 'ES 1101', credits: 6, grade: 'C', repeated: true },
  ]);
  assert.equal(firstClassAllowed.referredCredits, 6);
  assert.equal(firstClassAllowed.firstClassBlockedByRepeats, false);
  assert.equal(firstClassAllowed.standing.label, 'First Class');

  const firstClassBlocked = calculateGpaSummary([
    { code: 'PS 3101', credits: 50, grade: 'A+', nonGpa: false },
    { code: 'ES 1101', credits: 8, grade: 'C', repeated: true },
  ]);
  assert.equal(firstClassBlocked.referredCredits, 8);
  assert.equal(firstClassBlocked.firstClassBlockedByRepeats, true);
  assert.equal(firstClassBlocked.goldMedalBlockedByAttempt, true);
  assert.equal(firstClassBlocked.standing.downgradedByRepeats, true);
  assert.equal(firstClassBlocked.standing.label, 'Second Class (Upper Division)');
  assert.ok(allowed.gpa > 0 && highAllowed.gpa > 0);
});

test('calculateTargetGpa computes achievable, achieved, and impossible targets', () => {
  // Current 3.40 over 50 cr (170 pts). Remaining 50 cr. Total 100 cr.
  // Target 3.70 -> need 370 pts -> 200 pts in 50 cr -> 4.00
  const exactFirst = calculateTargetGpa({
    currentGpa: 3.4,
    currentCredits: 50,
    remainingCredits: 50,
    targetGpa: 3.7,
  });
  assert.equal(exactFirst.status, 'achievable');
  assert.ok(Math.abs(exactFirst.requiredGpa - 4.0) < 1e-9);

  // Target 3.80 -> impossible (> 4.00)
  const impossible = calculateTargetGpa({
    currentGpa: 3.4,
    currentCredits: 50,
    remainingCredits: 50,
    targetGpa: 3.8,
  });
  assert.equal(impossible.status, 'impossible');

  // Target 3.30 with current 3.60 over 60 cr and 40 cr remaining -> 3.3*100 - 3.6*60 = 114 / 40 = 2.85
  const upper = calculateTargetGpa({
    currentGpa: 3.6,
    currentCredits: 60,
    remainingCredits: 40,
    targetGpa: 3.3,
  });
  assert.equal(upper.status, 'achievable');
  assert.ok(Math.abs(upper.requiredGpa - 2.85) < 1e-9);
});

test('getDegreeStanding matches Table 8.3 thresholds', () => {
  assert.equal(getDegreeStanding(3.7, 10).label, 'First Class');
  assert.equal(getDegreeStanding(3.69, 10).label, 'Second Class (Upper Division)');
  assert.equal(getDegreeStanding(3.3, 10).label, 'Second Class (Upper Division)');
  assert.equal(getDegreeStanding(3.0, 10).label, 'Second Class (Lower Division)');
  assert.equal(getDegreeStanding(2.0, 10).label, 'Pass');
  assert.equal(getDegreeStanding(1.99, 10).label, 'Scholastic Probation');
});

test('Prospectus curriculum, medals, Dean List, and specialization benefits are complete', () => {
  const y1s1 = getPresetCourses('y1s1');
  assert.equal(y1s1.length, 11);
  assert.equal(y1s1.filter((c) => c.nonGpa).length, 4);
  assert.equal(Object.keys(SPECIALIZATIONS).length, 8);
  assert.equal(GOLD_MEDALS.length, 14);
  assert.equal(DEANS_LIST_CRITERIA.length, 7);
  assert.equal(SPECIALIZATION_PROCESS.length, 5);
  for (const id of Object.keys(SPECIALIZATIONS)) {
    assert.ok(SPECIALIZATION_BENEFITS[id], `Missing benefits info for ${id}`);
  }
});
