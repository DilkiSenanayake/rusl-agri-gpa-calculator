import test from 'node:test';
import assert from 'node:assert/strict';

import {
  calculateGpaSummary,
  getDegreeStanding,
  GRADE_POINTS,
} from '../src/gpa.js';
import {
  getPresetCourses,
  SPECIALIZATIONS,
} from '../src/curriculum.js';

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

test('calculateGpaSummary excludes Non-GPA (**) modules from GPA but counts earned credits', () => {
  const result = calculateGpaSummary([
    { code: 'ES 1101', credits: 2, grade: 'A', nonGpa: false },   // 2 * 4.0 = 8.0
    { code: 'AF 1101', credits: 2, grade: 'B+', nonGpa: false },  // 2 * 3.3 = 6.6
    { code: 'EG 1101', credits: 2, grade: 'C', nonGpa: true },    // Non-GPA, earned
    { code: 'IT 1101', credits: 2, grade: 'F', nonGpa: true },    // Non-GPA, failed -> not earned
    { code: 'PS 1101', credits: 2, grade: '', nonGpa: false },    // Ungraded -> ignored
  ]);

  assert.equal(result.gpaModuleCount, 2);
  assert.equal(result.gpaCredits, 4);
  assert.equal(result.earnedCredits, 6);
  assert.equal(result.formattedGpa, '3.65');
  assert.equal(result.hasFailedModule, true);
  assert.equal(result.standing.label, 'Second Class (Upper Division)');
});

test('calculateGpaSummary handles variable-credit modules like Y3S1', () => {
  const result = calculateGpaSummary([
    { code: 'PS 3101', credits: 5, grade: 'A+', nonGpa: false }, // 5 * 4.0 = 20.0
    { code: 'ES 3102', credits: 3, grade: 'B', nonGpa: false },  // 3 * 3.0 = 9.0
    { code: 'ES 3103', credits: 1, grade: 'A-', nonGpa: false }, // 1 * 3.7 = 3.7
  ]);

  // (20.0 + 9.0 + 3.7) / 9 = 32.7 / 9 = 3.6333...
  assert.equal(result.gpaCredits, 9);
  assert.equal(result.formattedGpa, '3.63');
  assert.equal(result.standing.label, 'Second Class (Upper Division)');
});

test('getDegreeStanding matches Table 8.3 thresholds', () => {
  assert.equal(getDegreeStanding(3.7, 10).label, 'First Class');
  assert.equal(getDegreeStanding(3.69, 10).label, 'Second Class (Upper Division)');
  assert.equal(getDegreeStanding(3.3, 10).label, 'Second Class (Upper Division)');
  assert.equal(getDegreeStanding(3.0, 10).label, 'Second Class (Lower Division)');
  assert.equal(getDegreeStanding(2.0, 10).label, 'Pass');
  assert.equal(getDegreeStanding(1.99, 10).label, 'Scholastic Probation');
  assert.equal(getDegreeStanding(0, 0).label, 'Enter grades to calculate');
});

test('Y1S1 preset has 11 modules with 4 Non-GPA courses', () => {
  const y1s1 = getPresetCourses('y1s1');
  assert.equal(y1s1.length, 11);
  assert.equal(y1s1.filter((c) => c.nonGpa).length, 4);
  assert.equal(y1s1.reduce((acc, c) => acc + c.credits, 0), 22);
});

test('All 8 specializations have valid Y3S2, Y4S1, Y4S2 courses', () => {
  assert.equal(Object.keys(SPECIALIZATIONS).length, 8);
  for (const spec of Object.values(SPECIALIZATIONS)) {
    const full = getPresetCourses('full_degree', spec.id);
    assert.ok(full.length > 50, `${spec.id} should include full core + specialization`);
  }
});
