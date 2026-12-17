/**
 * RUSL Faculty of Agriculture (BSc Hons Agriculture)
 * Official Grading Scale & Degree Class Rules (Prospectus 2021 - 2025, Section 8.0)
 */

export const GRADING_SCALE = [
  { grade: 'A+', gpa: 4.0, marks: '85–100' },
  { grade: 'A', gpa: 4.0, marks: '80–84' },
  { grade: 'A-', gpa: 3.7, marks: '75–79' },
  { grade: 'B+', gpa: 3.3, marks: '70–74' },
  { grade: 'B', gpa: 3.0, marks: '65–69' },
  { grade: 'B-', gpa: 2.7, marks: '60–64' },
  { grade: 'C+', gpa: 2.3, marks: '55–59' },
  { grade: 'C', gpa: 2.0, marks: '50–54' },
  { grade: 'C-', gpa: 1.7, marks: '45–49' },
  { grade: 'D', gpa: 1.3, marks: '40–44' },
  { grade: 'F', gpa: 0.0, marks: '< 40' },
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

/**
 * Resolve degree class / standing for a numeric GPA.
 * @param {number} gpa
 * @param {number} gradedGpaCredits
 * @returns {{ label: string, tone: string }}
 */
export function getDegreeStanding(gpa, gradedGpaCredits = 0) {
  if (gradedGpaCredits <= 0) {
    return { label: 'Enter grades to calculate', tone: 'neutral' };
  }
  const rounded = Number(gpa.toFixed(2));
  for (const item of DEGREE_CLASSES) {
    if (rounded >= item.minGpa) {
      return { label: item.label, tone: item.tone };
    }
  }
  return { label: 'Scholastic Probation', tone: 'probation' };
}

/**
 * Compute SGPA / FGPA and credit summary from a list of module entries.
 * Non-GPA modules (** in Prospectus) count toward earned credits (when passed)
 * but are excluded from GPA calculations.
 *
 * @param {Array<{ name?: string, credits: number|string, grade: string, nonGpa?: boolean }>} modules
 * @returns {{
 *   gpa: number,
 *   formattedGpa: string,
 *   gpaModuleCount: number,
 *   totalModuleCount: number,
 *   gpaCredits: number,
 *   nonGpaCredits: number,
 *   earnedCredits: number,
 *   totalListedCredits: number,
 *   hasFailedModule: boolean,
 *   standing: { label: string, tone: string }
 * }}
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

  for (const mod of modules) {
    const credits = Number(mod.credits);
    if (!Number.isFinite(credits) || credits <= 0) {
      continue;
    }

    totalModuleCount += 1;
    totalListedCredits += credits;

    const grade = (mod.grade || '').trim();
    const isGraded = Object.prototype.hasOwnProperty.call(GRADE_POINTS, grade);
    if (!isGraded) {
      continue;
    }

    if (grade === 'F') {
      hasFailedModule = true;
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
  const standing = getDegreeStanding(gpa, gpaCredits);

  return {
    gpa,
    formattedGpa: gpa.toFixed(2),
    gpaModuleCount,
    totalModuleCount,
    gpaCredits,
    nonGpaCredits,
    earnedCredits,
    totalListedCredits,
    hasFailedModule,
    standing,
  };
}
