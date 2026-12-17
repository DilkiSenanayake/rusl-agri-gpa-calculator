/**
 * RUSL Faculty of Agriculture (BSc Hons Agriculture)
 * Official Grading Scale, Target Planner, Repeat/Gold Medal Rules & Degree Classes
 * Source: Prospectus 2021 - 2025 (Sections 8.0 & 9.0)
 */

export const GRADING_SCALE = [
  { grade: 'A+', gpa: 4.0, marks: '85–100', minMark: 85 },
  { grade: 'A', gpa: 4.0, marks: '80–84', minMark: 80 },
  { grade: 'A-', gpa: 3.7, marks: '75–79', minMark: 75 },
  { grade: 'B+', gpa: 3.3, marks: '70–74', minMark: 70 },
  { grade: 'B', gpa: 3.0, marks: '65–69', minMark: 65 },
  { grade: 'B-', gpa: 2.7, marks: '60–64', minMark: 60 },
  { grade: 'C+', gpa: 2.3, marks: '55–59', minMark: 55 },
  { grade: 'C', gpa: 2.0, marks: '50–54', minMark: 50 },
  { grade: 'C-', gpa: 1.7, marks: '45–49', minMark: 45 },
  { grade: 'D', gpa: 1.3, marks: '40–44', minMark: 40 },
  { grade: 'F', gpa: 0.0, marks: '< 40', minMark: 0 },
];

export const GRADE_POINTS = Object.fromEntries(
  GRADING_SCALE.map((entry) => [entry.grade, entry.gpa])
);

export const DEGREE_CLASSES = [
  { label: 'First Class', minGpa: 3.70, range: '≥ 3.70', tone: 'excellent' },
  { label: 'Second Class (Upper Division)', minGpa: 3.30, range: '3.30 – 3.69', tone: 'good' },
  { label: 'Second Class (Lower Division)', minGpa: 3.00, range: '3.00 – 3.29', tone: 'fair' },
  { label: 'Pass', minGpa: 2.00, range: '2.00 – 2.99', tone: 'pass' },
  { label: 'Scholastic Probation', minGpa: 0.00, range: '< 2.00', tone: 'probation' },
];

export const GRADUATION_MIN_CREDITS = 128;
export const MAX_REFERRED_CREDITS_FOR_FIRST_CLASS = 6;

/**
 * Convert a raw percentage mark (0-100) to a RUSL Agriculture letter grade (Table 8.1).
 * Section 8.1: "The grade shall be given to the final-rounded mark of each course."
 * @param {number|string} rawMarks
 * @returns {string} Letter grade or '' if empty/invalid
 */
export function marksToGrade(rawMarks) {
  if (rawMarks === '' || rawMarks === null || rawMarks === undefined) {
    return '';
  }
  const num = Number(rawMarks);
  if (!Number.isFinite(num) || num < 0 || num > 100) {
    return '';
  }
  const rounded = Math.round(num);
  for (const row of GRADING_SCALE) {
    if (rounded >= row.minMark) {
      return row.grade;
    }
  }
  return 'F';
}

/**
 * Suggest the minimum letter grade whose GPV meets or exceeds a target GPA.
 * @param {number} requiredGpa
 * @returns {string}
 */
export function getNearestGradeForGpa(requiredGpa) {
  if (requiredGpa <= 0) return 'Any Pass (D+)';
  if (requiredGpa > 4.0) return 'Not Possible (> 4.00)';
  const sortedAsc = [...GRADING_SCALE].sort((a, b) => a.gpa - b.gpa);
  for (const row of sortedAsc) {
    if (row.gpa >= requiredGpa - 1e-9) {
      return row.grade;
    }
  }
  return 'A / A+';
}

/**
 * Calculate required average GPA in remaining credits to hit a target overall GPA.
 * @param {{ currentGpa: number, currentCredits: number, remainingCredits: number, targetGpa: number }} params
 */
export function calculateTargetGpa({ currentGpa, currentCredits, remainingCredits, targetGpa }) {
  const curGpa = Math.max(0, Math.min(4, Number(currentGpa) || 0));
  const curCr = Math.max(0, Number(currentCredits) || 0);
  const remCr = Math.max(0, Number(remainingCredits) || 0);
  const target = Math.max(0, Math.min(4, Number(targetGpa) || 0));

  if (remCr <= 0) {
    const achieved = curCr > 0 && curGpa >= target;
    return {
      requiredGpa: null,
      status: achieved ? 'achieved' : 'no-remaining',
      nearestGrade: achieved ? 'Already met' : 'Add remaining credits',
      projectedMaxGpa: curGpa,
    };
  }

  const totalCredits = curCr + remCr;
  const requiredPoints = target * totalCredits - curGpa * curCr;
  const requiredGpa = requiredPoints / remCr;
  const projectedMaxGpa = (curGpa * curCr + 4.0 * remCr) / totalCredits;

  if (requiredGpa <= 0) {
    return {
      requiredGpa: 0,
      status: 'achieved',
      nearestGrade: 'Already secured',
      projectedMaxGpa,
    };
  }
  if (requiredGpa > 4.0) {
    return {
      requiredGpa,
      status: 'impossible',
      nearestGrade: 'Not Possible (> 4.00)',
      projectedMaxGpa,
    };
  }
  return {
    requiredGpa,
    status: 'achievable',
    nearestGrade: getNearestGradeForGpa(requiredGpa),
    projectedMaxGpa,
  };
}

/**
 * Resolve degree class / standing for a numeric GPA.
 * @param {number} gpa
 * @param {number} gradedGpaCredits
 * @param {{ referredCredits?: number }} [options]
 * @returns {{ label: string, tone: string, rawLabel: string, downgradedByRepeats: boolean }}
 */
export function getDegreeStanding(gpa, gradedGpaCredits = 0, options = {}) {
  if (gradedGpaCredits <= 0) {
    return {
      label: 'Enter grades to calculate',
      rawLabel: 'Enter grades to calculate',
      tone: 'neutral',
      downgradedByRepeats: false,
    };
  }
  const rounded = Number(gpa.toFixed(2));
  let matched = DEGREE_CLASSES[DEGREE_CLASSES.length - 1];
  for (const item of DEGREE_CLASSES) {
    if (rounded >= item.minGpa) {
      matched = item;
      break;
    }
  }

  const referredCredits = Number(options.referredCredits || 0);
  if (matched.label === 'First Class' && referredCredits > MAX_REFERRED_CREDITS_FOR_FIRST_CLASS) {
    return {
      label: 'Second Class (Upper Division)',
      rawLabel: matched.label,
      tone: 'good',
      downgradedByRepeats: true,
    };
  }

  return {
    label: matched.label,
    rawLabel: matched.label,
    tone: matched.tone,
    downgradedByRepeats: false,
  };
}

/**
 * Compute SGPA / FGPA, credit summary, and repeat/gold medal eligibility flags.
 *
 * @param {Array<{ name?: string, credits: number|string, grade: string, nonGpa?: boolean, repeated?: boolean }>} modules
 */
export function calculateGpaSummary(modules) {
  let weightedPoints = 0;
  let gpaCredits = 0;
  let nonGpaCredits = 0;
  let earnedCredits = 0;
  let totalListedCredits = 0;
  let gpaModuleCount = 0;
  let totalModuleCount = 0;
  let hasFailedModule = false;
  let hasRepeatedModule = false;
  let referredCredits = 0;

  for (const mod of modules) {
    const credits = Number(mod.credits);
    if (!Number.isFinite(credits) || credits <= 0) {
      continue;
    }

    totalModuleCount += 1;
    totalListedCredits += credits;

    const grade = (mod.grade || '').trim();
    const isGraded = Object.prototype.hasOwnProperty.call(GRADE_POINTS, grade);
    const isRepeated = Boolean(mod.repeated);

    if (isRepeated) {
      hasRepeatedModule = true;
      referredCredits += credits;
    }

    if (!isGraded) {
      continue;
    }

    if (grade === 'F') {
      hasFailedModule = true;
      if (!isRepeated) {
        referredCredits += credits;
      }
    } else {
      earnedCredits += credits;
    }

    if (mod.nonGpa) {
      nonGpaCredits += credits;
      continue;
    }

    gpaModuleCount += 1;
    gpaCredits += credits;
    weightedPoints += credits * GRADE_POINTS[grade];
  }

  const gpa = gpaCredits > 0 ? weightedPoints / gpaCredits : 0;
  const standing = getDegreeStanding(gpa, gpaCredits, { referredCredits });
  const firstClassBlockedByRepeats = referredCredits > MAX_REFERRED_CREDITS_FOR_FIRST_CLASS;
  const goldMedalBlockedByAttempt = hasFailedModule || hasRepeatedModule;

  return {
    gpa,
    formattedGpa: gpa.toFixed(2),
    gpaModuleCount,
    totalModuleCount,
    gpaCredits,
    nonGpaCredits,
    earnedCredits,
    totalListedCredits,
    referredCredits,
    hasFailedModule,
    hasRepeatedModule,
    firstClassBlockedByRepeats,
    goldMedalBlockedByAttempt,
    standing,
  };
}
