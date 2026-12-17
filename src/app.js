import {
  GRADING_SCALE,
  DEGREE_CLASSES,
  GRADUATION_MIN_CREDITS,
  MAX_REFERRED_CREDITS_FOR_FIRST_CLASS,
  calculateGpaSummary,
  calculateTargetGpa,
  marksToGrade,
} from './gpa.js';
import {
  PRESET_MODES,
  SPECIALIZATIONS,
  getPresetCourses,
} from './curriculum.js';
import {
  GOLD_MEDALS,
  DEANS_LIST_CRITERIA,
  SPECIALIZATION_PROCESS,
  SPECIALIZATION_BENEFITS,
} from './honoursData.js';

const STORAGE_KEY = 'rusl_agri_gpa_hub_v2';
const PAGES = ['calculator', 'planner', 'honours', 'specializations'];

const SUN_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
const MOON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

const DEFAULT_STATE = {
  theme: 'light',
  activePage: 'calculator',
  entryMode: 'grade',
  mode: 'y1s1',
  specId: 'ae',
  studentName: '',
  studentIndex: '',
  savedGrades: {},
  savedMarks: {},
  savedRepeats: {},
  customModules: [
    {
      id: crypto.randomUUID(),
      code: '',
      name: '',
      credits: 2,
      grade: 'A',
      marks: '',
      nonGpa: false,
      repeated: false,
    },
  ],
  addedOptionalCodes: [],
  deansChecks: {},
  medalsFilter: 'all',
};

let state = loadInitialState();
let currentModules = buildModulesForState();
let toastTimer = null;

// ==================== DOM ELEMENTS ====================
const htmlEl = document.documentElement;
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const themeIconEl = document.getElementById('theme-icon');
const themeLabelEl = document.getElementById('theme-label');
const navTabs = document.querySelectorAll('.nav-tab');
const brandLink = document.getElementById('brand-link');

const actionToastEl = document.getElementById('action-toast');
const printReportBtn = document.getElementById('print-report-btn');
const copyShareBtn = document.getElementById('copy-share-btn');
const exportBackupBtn = document.getElementById('export-backup-btn');
const importBackupInput = document.getElementById('import-backup-input');
const printDateEl = document.getElementById('print-date');
const printStudentMetaEl = document.getElementById('print-student-meta');

const studentNameInput = document.getElementById('student-name-input');
const studentIndexInput = document.getElementById('student-index-input');
const entryGradeBtn = document.getElementById('entry-grade-btn');
const entryMarksBtn = document.getElementById('entry-marks-btn');
const quickMarksInput = document.getElementById('quick-marks-input');
const quickMarksResultEl = document.getElementById('quick-marks-result');
const colGradeLabelEl = document.getElementById('col-grade-label');

const modeGridEl = document.getElementById('mode-grid');
const specPanelEl = document.getElementById('spec-panel');
const specSelectEl = document.getElementById('spec-select');
const optionalPickerWrapEl = document.getElementById('optional-picker-wrap');
const optionalSelectEl = document.getElementById('optional-select');
const addOptionalBtnEl = document.getElementById('add-optional-btn');
const modulesListEl = document.getElementById('modules-list');
const addModuleBtnEl = document.getElementById('add-module-btn');
const clearGradesBtnEl = document.getElementById('clear-grades-btn');
const rulesAlertsEl = document.getElementById('rules-alerts');

const summaryModulesEl = document.getElementById('summary-modules');
const summaryGpaCreditsEl = document.getElementById('summary-gpa-credits');
const summaryEarnedCreditsEl = document.getElementById('summary-earned-credits');
const creditProgressFillEl = document.getElementById('credit-progress-fill');
const summaryReferredCreditsEl = document.getElementById('summary-referred-credits');
const gradeDistRowEl = document.getElementById('grade-dist-row');
const gpaModeTitleEl = document.getElementById('gpa-mode-title');
const summaryNoteEl = document.getElementById('summary-note');
const summaryGpaEl = document.getElementById('summary-gpa');
const summaryStandingEl = document.getElementById('summary-standing');
const gradingScaleBodyEl = document.getElementById('grading-scale-body');
const degreeClassesBodyEl = document.getElementById('degree-classes-body');

// Planner DOM
const syncFromCalcBtn = document.getElementById('sync-from-calc-btn');
const plannerCurGpaInput = document.getElementById('planner-cur-gpa');
const plannerCurCreditsInput = document.getElementById('planner-cur-credits');
const plannerRemCreditsInput = document.getElementById('planner-rem-credits');
const plannerCustomTargetInput = document.getElementById('planner-custom-target');
const plannerMaxBoxEl = document.getElementById('planner-max-box');
const targetCardsEl = document.getElementById('target-cards');
const plannerRulesCheckEl = document.getElementById('planner-rules-check');

// Honours & Medals DOM
const deansStatusBoxEl = document.getElementById('deans-status-box');
const deansChecklistEl = document.getElementById('deans-checklist');
const medalReadinessBoxEl = document.getElementById('medal-readiness-box');
const medalsFilterAllBtn = document.getElementById('medals-filter-all');
const medalsFilterSpecBtn = document.getElementById('medals-filter-spec');
const medalsGridEl = document.getElementById('medals-grid');

// Specializations DOM
const specProcessTimelineEl = document.getElementById('spec-process-timeline');
const specsBenefitsGridEl = document.getElementById('specs-benefits-grid');

// ==================== STATE & STORAGE ====================
function encodeSharePayload(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (const b of bytes) {
    binary += String.fromCharCode(b);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeSharePayload(encoded) {
  const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}

function normalizeState(raw) {
  const merged = {
    ...structuredClone(DEFAULT_STATE),
    ...raw,
    savedGrades: raw?.savedGrades || {},
    savedMarks: raw?.savedMarks || {},
    savedRepeats: raw?.savedRepeats || {},
    deansChecks: raw?.deansChecks || {},
    addedOptionalCodes: Array.isArray(raw?.addedOptionalCodes) ? raw.addedOptionalCodes : [],
    customModules:
      Array.isArray(raw?.customModules) && raw.customModules.length > 0
        ? raw.customModules
        : structuredClone(DEFAULT_STATE.customModules),
  };
  if (!PAGES.includes(merged.activePage)) merged.activePage = 'calculator';
  if (merged.theme !== 'dark') merged.theme = 'light';
  return merged;
}

function loadInitialState() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#share=')) {
    try {
      const payload = decodeSharePayload(hash.slice('#share='.length));
      const restored = normalizeState(payload);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(restored));
      history.replaceState(null, '', '#calculator');
      setTimeout(() => showToast('Restored shared grades link.'), 150);
      return restored;
    } catch {
      // Fallback to localStorage
    }
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const normalized = normalizeState(parsed);
    const pageHash = hash.replace(/^#/, '');
    if (PAGES.includes(pageHash)) {
      normalized.activePage = pageHash;
    }
    return normalized;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

function showToast(msg) {
  actionToastEl.textContent = msg;
  actionToastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    actionToastEl.classList.add('hidden');
  }, 3200);
}

// ==================== THEME & NAVIGATION ====================
function applyTheme() {
  htmlEl.setAttribute('data-theme', state.theme);
  const isDark = state.theme === 'dark';
  themeIconEl.innerHTML = isDark ? SUN_SVG : MOON_SVG;
  themeLabelEl.textContent = isDark ? 'Light' : 'Dark';
}

function switchPage(pageId) {
  if (!PAGES.includes(pageId)) return;
  state.activePage = pageId;
  saveState();

  for (const page of PAGES) {
    document.getElementById(`page-${page}`)?.classList.toggle('active', page === pageId);
  }
  navTabs.forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.page === pageId);
  });

  if (window.location.hash !== `#${pageId}`) {
    history.replaceState(null, '', `#${pageId}`);
  }

  if (pageId === 'planner') renderPlanner();
  if (pageId === 'honours') renderHonoursPage();
}

// ==================== CALCULATOR LOGIC ====================
function isSpecMode(modeId) {
  return modeId === 'spec_y3s2' || modeId === 'spec_y4' || modeId === 'full_degree';
}

function buildModulesForState() {
  if (state.mode === 'custom') {
    return state.customModules.map((mod) => ({ ...mod }));
  }

  const base = getPresetCourses(state.mode, state.specId);
  const spec = SPECIALIZATIONS[state.specId] || SPECIALIZATIONS.ae;

  const optionalExtras =
    state.mode === 'spec_y3s2' || state.mode === 'full_degree'
      ? spec.optionalY3S2
          .filter((course) => state.addedOptionalCodes.includes(course.code))
          .map((course) => ({ ...course, semester: 'Y3S2 Opt', nonGpa: Boolean(course.nonGpa) }))
      : [];

  return [...base, ...optionalExtras].map((course) => ({
    id: course.code,
    code: course.code,
    name: course.name,
    semester: course.semester,
    credits: course.credits,
    nonGpa: Boolean(course.nonGpa),
    grade: state.savedGrades[course.code] ?? '',
    marks: state.savedMarks[course.code] ?? '',
    repeated: Boolean(state.savedRepeats[course.code]),
  }));
}

function renderReferenceTables() {
  gradingScaleBodyEl.innerHTML = GRADING_SCALE.map(
    (row) => `
      <tr>
        <td>${row.grade}</td>
        <td>${row.gpa.toFixed(1)}</td>
        <td>${row.marks}</td>
      </tr>
    `
  ).join('');

  degreeClassesBodyEl.innerHTML = DEGREE_CLASSES.map(
    (row) => `
      <tr>
        <td>${row.label}</td>
        <td>${row.range}</td>
      </tr>
    `
  ).join('');
}

function renderModes() {
  modeGridEl.innerHTML = '';
  for (const mode of PRESET_MODES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `mode-btn${state.mode === mode.id ? ' active' : ''}`;
    btn.innerHTML = `
      <span class="mode-title">${mode.label}</span>
      <span class="mode-sub">${mode.sublabel}</span>
    `;
    btn.addEventListener('click', () => {
      state.mode = mode.id;
      currentModules = buildModulesForState();
      saveState();
      renderModes();
      renderSpecPanel();
      renderModules();
      renderSummary();
    });
    modeGridEl.appendChild(btn);
  }
}

function renderSpecPanel() {
  const showSpec = isSpecMode(state.mode);
  specPanelEl.classList.toggle('hidden', !showSpec);
  if (!showSpec) return;

  specSelectEl.innerHTML = Object.values(SPECIALIZATIONS)
    .map(
      (spec) =>
        `<option value="${spec.id}" ${spec.id === state.specId ? 'selected' : ''}>${spec.name} (${spec.department})</option>`
    )
    .join('');

  const showOptional = state.mode === 'spec_y3s2' || state.mode === 'full_degree';
  optionalPickerWrapEl.style.display = showOptional ? 'block' : 'none';

  if (showOptional) {
    const spec = SPECIALIZATIONS[state.specId] || SPECIALIZATIONS.ae;
    optionalSelectEl.innerHTML = spec.optionalY3S2
      .map(
        (course) =>
          `<option value="${course.code}">${course.code} — ${course.name} (${course.credits} cr)</option>`
      )
      .join('');
  }
}

function buildGradeOptions(selectedGrade) {
  const placeholder = `<option value="" ${selectedGrade === '' ? 'selected' : ''}>--</option>`;
  const options = GRADING_SCALE.map(
    (item) =>
      `<option value="${item.grade}" ${selectedGrade === item.grade ? 'selected' : ''}>${item.grade}</option>`
  ).join('');
  return placeholder + options;
}

function syncEntryModeUI() {
  const isMarks = state.entryMode === 'marks';
  entryGradeBtn.classList.toggle('active', !isMarks);
  entryMarksBtn.classList.toggle('active', isMarks);
  colGradeLabelEl.textContent = isMarks ? 'Marks → Grade' : 'Grade';
}

function renderModules() {
  modulesListEl.innerHTML = '';
  const isMarksMode = state.entryMode === 'marks';

  currentModules.forEach((mod, index) => {
    const row = document.createElement('div');
    row.className = 'module-row';

    // 1. Course Code & Title
    const nameWrap = document.createElement('div');
    nameWrap.className = 'module-name-wrap';

    if (mod.semester) {
      const semBadge = document.createElement('span');
      semBadge.className = 'sem-tag';
      semBadge.textContent = mod.semester;
      nameWrap.appendChild(semBadge);
    }

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.className = 'module-name-input';
    nameInput.placeholder = 'Course code & title';
    nameInput.value = mod.code ? `${mod.code} — ${mod.name}` : mod.name;
    nameInput.setAttribute('aria-label', 'Course name');
    nameInput.addEventListener('input', (e) => {
      mod.name = e.target.value;
      mod.code = '';
      if (state.mode === 'custom') {
        state.customModules = currentModules;
        saveState();
      }
    });
    nameWrap.appendChild(nameInput);

    // 2. Credits
    const creditsInput = document.createElement('input');
    creditsInput.type = 'number';
    creditsInput.min = '0';
    creditsInput.max = '20';
    creditsInput.step = '1';
    creditsInput.className = 'input-cell';
    creditsInput.value = mod.credits;
    creditsInput.setAttribute('aria-label', 'Credits');
    creditsInput.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      mod.credits = Number.isFinite(val) && val >= 0 ? val : 0;
      if (state.mode === 'custom') state.customModules = currentModules;
      saveState();
      renderSummary();
    });

    // 3. Grade OR Marks-to-Grade cell
    let gradeCell;
    if (isMarksMode) {
      const wrap = document.createElement('div');
      wrap.className = 'marks-cell-wrap';

      const marksInput = document.createElement('input');
      marksInput.type = 'number';
      marksInput.min = '0';
      marksInput.max = '100';
      marksInput.step = '1';
      marksInput.placeholder = '%';
      marksInput.className = 'input-cell';
      marksInput.value = mod.marks ?? '';
      marksInput.setAttribute('aria-label', 'Percentage marks');

      const badge = document.createElement('span');
      badge.className = 'marks-badge';
      badge.textContent = mod.grade || '--';

      marksInput.addEventListener('input', (e) => {
        const raw = e.target.value;
        mod.marks = raw;
        const converted = marksToGrade(raw);
        mod.grade = converted;
        badge.textContent = converted || '--';

        if (state.mode === 'custom') {
          state.customModules = currentModules;
        } else if (mod.code) {
          if (raw !== '') state.savedMarks[mod.code] = raw;
          else delete state.savedMarks[mod.code];

          if (converted) state.savedGrades[mod.code] = converted;
          else delete state.savedGrades[mod.code];
        }
        saveState();
        renderSummary();
      });

      wrap.append(marksInput, badge);
      gradeCell = wrap;
    } else {
      const gradeSelect = document.createElement('select');
      gradeSelect.className = 'input-cell';
      gradeSelect.setAttribute('aria-label', 'Grade');
      gradeSelect.innerHTML = buildGradeOptions(mod.grade || '');
      gradeSelect.addEventListener('change', (e) => {
        mod.grade = e.target.value;
        mod.marks = '';
        if (state.mode === 'custom') {
          state.customModules = currentModules;
        } else if (mod.code) {
          delete state.savedMarks[mod.code];
          if (mod.grade) state.savedGrades[mod.code] = mod.grade;
          else delete state.savedGrades[mod.code];
        }
        saveState();
        renderSummary();
      });
      gradeCell = gradeSelect;
    }

    // 4. GPA vs Non-GPA
    const gpaToggleBtn = document.createElement('button');
    gpaToggleBtn.type = 'button';
    gpaToggleBtn.className = `gpa-toggle-btn${mod.nonGpa ? ' non-gpa' : ''}`;
    gpaToggleBtn.textContent = mod.nonGpa ? 'Non-GPA' : 'GPA';
    gpaToggleBtn.title = mod.nonGpa
      ? 'Non-GPA (**): excluded from GPA. Click to toggle.'
      : 'GPA course. Click to mark as Non-GPA.';
    gpaToggleBtn.addEventListener('click', () => {
      mod.nonGpa = !mod.nonGpa;
      if (state.mode === 'custom') {
        state.customModules = currentModules;
        saveState();
      }
      renderModules();
      renderSummary();
    });

    // 5. Attempt toggle
    const attemptBtn = document.createElement('button');
    attemptBtn.type = 'button';
    attemptBtn.className = `attempt-toggle-btn${mod.repeated ? ' repeated' : ''}`;
    attemptBtn.textContent = mod.repeated ? 'Repeat' : '1st';
    attemptBtn.title = mod.repeated
      ? 'Repeated/referred course (affects First Class > 6 credits & Gold Medals).'
      : '1st attempt. Click to mark as Repeat/Referred.';
    attemptBtn.addEventListener('click', () => {
      mod.repeated = !mod.repeated;
      if (state.mode === 'custom') {
        state.customModules = currentModules;
      } else if (mod.code) {
        if (mod.repeated) state.savedRepeats[mod.code] = true;
        else delete state.savedRepeats[mod.code];
      }
      saveState();
      renderModules();
      renderSummary();
    });

    // 6. Remove
    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'remove-btn no-print';
    removeBtn.textContent = '×';
    removeBtn.setAttribute('aria-label', `Remove ${mod.name || 'course'}`);
    removeBtn.addEventListener('click', () => {
      if (mod.semester === 'Y3S2 Opt' && mod.code) {
        state.addedOptionalCodes = state.addedOptionalCodes.filter((c) => c !== mod.code);
      }
      currentModules.splice(index, 1);
      if (state.mode === 'custom') state.customModules = currentModules;
      saveState();
      renderModules();
      renderSummary();
    });

    row.append(nameWrap, creditsInput, gradeCell, gpaToggleBtn, attemptBtn, removeBtn);
    modulesListEl.appendChild(row);
  });
}

function renderRuleAlerts(summary) {
  const alerts = [];

  if (summary.hasFailedModule) {
    alerts.push({
      type: 'danger',
      text: 'Repeat Rule (Section 8.4): Courses with an "F" grade must be repeated at the next earliest opportunity; the maximum repeat grade is capped at "C" (2.00).',
    });
  }

  if (summary.firstClassBlockedByRepeats) {
    alerts.push({
      type: 'danger',
      text: `First Class Rule (Section 8.3): ${summary.referredCredits} referred/repeated credits recorded (max ${MAX_REFERRED_CREDITS_FOR_FIRST_CLASS} allowed). First Class Honours cannot be awarded.`,
    });
  } else if (summary.referredCredits > 0) {
    alerts.push({
      type: 'warn',
      text: `Referred Credits Watch (Section 8.3): ${summary.referredCredits} of 6 maximum referred credits used for First Class eligibility.`,
    });
  }

  if (summary.goldMedalBlockedByAttempt) {
    alerts.push({
      type: 'warn',
      text: 'Gold Medal Rule (Section 9.1): Faculty Gold Medals require passing all subjects on the 1st attempt.',
    });
  }

  rulesAlertsEl.innerHTML = alerts
    .map((a) => `<div class="rule-alert ${a.type}">${a.text}</div>`)
    .join('');
}

function renderGradeDistribution() {
  const counts = {};
  for (const mod of currentModules) {
    const g = (mod.grade || '').trim();
    if (g && Number(mod.credits) > 0) {
      counts[g] = (counts[g] || 0) + 1;
    }
  }
  const ordered = GRADING_SCALE.filter((item) => counts[item.grade]).map(
    (item) => `<span class="dist-chip">${item.grade} ×${counts[item.grade]}</span>`
  );
  gradeDistRowEl.innerHTML = ordered.join('');
}

function renderSummary() {
  const summary = calculateGpaSummary(currentModules);

  summaryModulesEl.textContent = String(summary.gpaModuleCount);
  summaryGpaCreditsEl.textContent = String(summary.gpaCredits);
  summaryEarnedCreditsEl.textContent = `${summary.earnedCredits} / ${GRADUATION_MIN_CREDITS} cr`;
  summaryReferredCreditsEl.textContent = `${summary.referredCredits} / 6`;
  summaryGpaEl.textContent = summary.formattedGpa;

  const pct = Math.min(100, Math.round((summary.earnedCredits / GRADUATION_MIN_CREDITS) * 100));
  creditProgressFillEl.style.width = `${pct}%`;

  const isSingleSem = ['y1s1', 'y1s2', 'y2s1', 'y2s2', 'y3s1', 'spec_y3s2'].includes(state.mode);
  gpaModeTitleEl.textContent = isSingleSem ? 'Semester GPA (SGPA)' : 'Cumulative / Final GPA (FGPA)';

  summaryStandingEl.textContent = summary.standing.downgradedByRepeats
    ? `${summary.standing.label} (First Class blocked)`
    : summary.standing.label;
  summaryStandingEl.className = `standing-badge ${summary.standing.tone}`;

  if (summary.gpa > 0 && summary.gpa < 2.0) {
    summaryNoteEl.textContent =
      'Section 8.4: FGPA below 2.00 places a student under Scholastic Probation until elevated to 2.00.';
  } else {
    summaryNoteEl.textContent =
      'Courses marked ** (Non-GPA) count toward earned credits only.';
  }

  renderGradeDistribution();
  renderRuleAlerts(summary);
}

// ==================== TARGET GPA PLANNER ====================
function renderPlanner() {
  const currentGpa = Number(plannerCurGpaInput.value) || 0;
  const currentCredits = Number(plannerCurCreditsInput.value) || 0;
  const remainingCredits = Number(plannerRemCreditsInput.value) || 0;
  const customTarget = Number(plannerCustomTargetInput.value) || 3.5;

  const targets = [
    { name: 'First Class', targetGpa: 3.7 },
    { name: 'Second Class (Upper)', targetGpa: 3.3 },
    { name: 'Second Class (Lower)', targetGpa: 3.0 },
    { name: `Custom Goal (${customTarget.toFixed(2)})`, targetGpa: customTarget },
  ];

  let maxPossible = currentGpa;
  targetCardsEl.innerHTML = targets
    .map((item) => {
      const res = calculateTargetGpa({
        currentGpa,
        currentCredits,
        remainingCredits,
        targetGpa: item.targetGpa,
      });
      maxPossible = res.projectedMaxGpa;

      const reqText =
        res.requiredGpa === null
          ? '—'
          : res.status === 'achieved'
            ? 'Secured'
            : res.requiredGpa.toFixed(2);

      return `
        <div class="target-item ${res.status}">
          <div class="target-label">${item.name} (${item.targetGpa.toFixed(2)}+)</div>
          <div class="target-req">${reqText}</div>
          <span class="target-grade-pill">Target avg: ${res.nearestGrade}</span>
        </div>
      `;
    })
    .join('');

  plannerMaxBoxEl.innerHTML = `
    <strong>Maximum Achievable FGPA:</strong> Scoring <span class="mono">4.00</span> (A / A+) across
    all <span class="mono">${remainingCredits}</span> remaining GPA credits brings your final GPA to
    <strong class="mono">${maxPossible.toFixed(2)}</strong>.
  `;

  const calcSummary = calculateGpaSummary(currentModules);
  const checks = [
    {
      ok: !calcSummary.firstClassBlockedByRepeats,
      title: 'First Class Referred Credit Cap (≤ 6 cr)',
      detail: `Current referred/repeated credits: ${calcSummary.referredCredits} / 6 max (Section 8.3).`,
    },
    {
      ok: !calcSummary.goldMedalBlockedByAttempt,
      title: '1st-Attempt Gold Medal Standing',
      detail: calcSummary.goldMedalBlockedByAttempt
        ? 'Blocked in current calculator view because at least one course is marked "F" or "Repeat".'
        : 'All graded/marked courses in calculator are 1st-attempt passes.',
    },
    {
      ok: calcSummary.gpaCredits === 0 || calcSummary.gpa >= 2.0,
      title: 'Good Academic Standing (FGPA ≥ 2.00)',
      detail:
        calcSummary.gpaCredits === 0
          ? 'Enter grades in the Calculator to evaluate standing.'
          : `Current calculator GPA is ${calcSummary.formattedGpa} (minimum 2.00 required).`,
    },
    {
      ok: calcSummary.earnedCredits >= GRADUATION_MIN_CREDITS,
      title: 'Graduation Credit Requirement (128 Credits)',
      detail: `Earned in current view: ${calcSummary.earnedCredits} / ${GRADUATION_MIN_CREDITS} credits.`,
    },
  ];

  plannerRulesCheckEl.innerHTML = checks
    .map(
      (c) => `
        <div class="rule-check-item ${c.ok ? 'ok' : 'blocked'}">
          <strong>${c.ok ? 'PASS' : 'CHECK'} — ${c.title}</strong>
          <span>${c.detail}</span>
        </div>
      `
    )
    .join('');
}

// ==================== HONOURS, MEDALS & DEAN'S LIST ====================
function renderHonoursPage() {
  const summary = calculateGpaSummary(currentModules);
  const spec = SPECIALIZATIONS[state.specId] || SPECIALIZATIONS.ae;

  const checkedCount = DEANS_LIST_CRITERIA.filter((c) => state.deansChecks[c.id]).length;
  const gpaOk = summary.gpaCredits > 0 && summary.gpa >= 3.3;
  deansStatusBoxEl.innerHTML = `
    <strong>Calculator GPA:</strong> <span class="mono">${summary.formattedGpa}</span> (${summary.standing.label})<br />
    <strong>Criteria Prepared:</strong> <span class="mono">${checkedCount} / ${DEANS_LIST_CRITERIA.length}</span> items checked<br />
    <strong>Assessment:</strong> ${
      summary.gpaCredits === 0
        ? 'Enter your academic year grades in the Calculator to evaluate your SGPA.'
        : gpaOk
          ? 'Strong academic standing (≥ 3.30). Gather supporting proofs for your extracurricular/research items and submit via MIS with mentor approval.'
          : 'Focus on strengthening your academic-year SGPA and documenting extracurricular, research, or community contributions for MIS review.'
    }
  `;

  deansChecklistEl.innerHTML = '';
  for (const item of DEANS_LIST_CRITERIA) {
    const label = document.createElement('label');
    label.className = 'check-row';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = Boolean(state.deansChecks[item.id]);
    cb.addEventListener('change', () => {
      state.deansChecks[item.id] = cb.checked;
      saveState();
      renderHonoursPage();
    });
    const span = document.createElement('span');
    span.textContent = item.label;
    label.append(cb, span);
    deansChecklistEl.appendChild(label);
  }

  medalReadinessBoxEl.innerHTML = `
    <strong>Selected Track:</strong> ${spec.name} (${spec.department})<br />
    <strong>1st-Attempt Rule:</strong> ${
      summary.goldMedalBlockedByAttempt
        ? 'Blocked — repeat or "F" grade detected in calculator.'
        : 'Clear — no repeats or "F" grades detected.'
    }<br />
    <strong>Class Benchmark:</strong> ${
      summary.gpaCredits === 0
        ? 'Pending grades (requires ≥ 3.30 FGPA / 2nd Class Upper, except Core Medal).'
        : summary.gpa >= 3.3
          ? `Meets ≥ 3.30 FGPA (${summary.formattedGpa}). Medals go to the highest qualifying FGPA in each scope.`
          : `Currently ${summary.formattedGpa}; requires ≥ 3.30 FGPA for specialization/overall Gold Medals.`
    }
  `;

  medalsFilterAllBtn.classList.toggle('active', state.medalsFilter === 'all');
  medalsFilterSpecBtn.classList.toggle('active', state.medalsFilter === 'spec');

  const visibleMedals =
    state.medalsFilter === 'spec'
      ? GOLD_MEDALS.filter((m) => m.specIds.includes(state.specId))
      : GOLD_MEDALS;

  medalsGridEl.innerHTML = visibleMedals
    .map((medal) => {
      const matchesSpec = medal.specIds.includes(state.specId);
      let badgeText = 'Other Track';
      let badgeClass = 'pending';

      if (summary.goldMedalBlockedByAttempt) {
        badgeText = 'Blocked (1st Attempt Only)';
        badgeClass = 'ineligible';
      } else if (!matchesSpec) {
        badgeText = 'Other Track';
        badgeClass = 'pending';
      } else if (medal.scopeType === 'core' && summary.gpaCredits > 0) {
        badgeText = 'Eligible (Top Core GPA)';
        badgeClass = 'eligible';
      } else if (summary.gpaCredits > 0 && summary.gpa >= 3.3) {
        badgeText = 'Qualified (≥ 3.30 & 1st Try)';
        badgeClass = 'eligible';
      } else if (summary.gpaCredits > 0) {
        badgeText = 'Needs FGPA ≥ 3.30';
        badgeClass = 'pending';
      } else {
        badgeText = 'Matches Track';
        badgeClass = 'eligible';
      }

      return `
        <article class="medal-card ${matchesSpec ? 'highlighted' : ''}">
          <div class="medal-top">
            <span class="medal-num">#${String(medal.no).padStart(2, '0')}</span>
            <span class="medal-status ${badgeClass}">${badgeText}</span>
          </div>
          <div class="medal-name">${medal.name}</div>
          <div class="medal-award">${medal.award}</div>
          <ul class="medal-criteria">
            ${medal.criteria.map((c) => `<li>${c}</li>`).join('')}
          </ul>
        </article>
      `;
    })
    .join('');
}

// ==================== SPECIALIZATIONS PAGE ====================
function renderSpecializationsPage() {
  specProcessTimelineEl.innerHTML = SPECIALIZATION_PROCESS.map(
    (step) => `
      <div class="timeline-step">
        <span class="step-badge">${step.step}</span>
        <h3>${step.title}</h3>
        <p>${step.detail}</p>
      </div>
    `
  ).join('');

  specsBenefitsGridEl.innerHTML = '';
  for (const spec of Object.values(SPECIALIZATIONS)) {
    const info = SPECIALIZATION_BENEFITS[spec.id];
    const card = document.createElement('article');
    card.className = 'spec-card';
    card.innerHTML = `
      <div class="spec-dept">Dept. of ${spec.department}</div>
      <h3>${spec.name}</h3>
      <div class="spec-tagline">${info.tagline}</div>
      <p class="spec-focus">${info.focus}</p>
      <ul class="spec-benefits-list">
        ${info.benefits.map((b) => `<li>${b}</li>`).join('')}
      </ul>
      <div class="spec-card-footer">
        <span class="spec-counts">
          ${spec.compulsoryY3S2.length} compulsory • ${spec.optionalY3S2.length} electives (Y3S2)
        </span>
      </div>
    `;

    const loadBtn = document.createElement('button');
    loadBtn.type = 'button';
    loadBtn.className = 'btn-solid';
    loadBtn.textContent = 'Load in Calculator';
    loadBtn.addEventListener('click', () => {
      state.specId = spec.id;
      state.mode = 'full_degree';
      state.addedOptionalCodes = [];
      currentModules = buildModulesForState();
      saveState();
      renderModes();
      renderSpecPanel();
      renderModules();
      renderSummary();
      switchPage('calculator');
      showToast(`Loaded ${spec.name} in Calculator.`);
    });

    card.querySelector('.spec-card-footer').appendChild(loadBtn);
    specsBenefitsGridEl.appendChild(card);
  }
}

// ==================== EVENT LISTENERS ====================
themeToggleBtn.addEventListener('click', () => {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  saveState();
  applyTheme();
});

navTabs.forEach((tab) => {
  tab.addEventListener('click', () => switchPage(tab.dataset.page));
});

brandLink.addEventListener('click', (e) => {
  e.preventDefault();
  switchPage('calculator');
});

window.addEventListener('hashchange', () => {
  const page = window.location.hash.replace(/^#/, '');
  if (PAGES.includes(page)) switchPage(page);
});

studentNameInput.value = state.studentName || '';
studentIndexInput.value = state.studentIndex || '';
studentNameInput.addEventListener('input', (e) => {
  state.studentName = e.target.value;
  saveState();
});
studentIndexInput.addEventListener('input', (e) => {
  state.studentIndex = e.target.value;
  saveState();
});

entryGradeBtn.addEventListener('click', () => {
  state.entryMode = 'grade';
  saveState();
  syncEntryModeUI();
  renderModules();
});

entryMarksBtn.addEventListener('click', () => {
  state.entryMode = 'marks';
  saveState();
  syncEntryModeUI();
  renderModules();
});

quickMarksInput.addEventListener('input', (e) => {
  const val = e.target.value;
  if (val === '') {
    quickMarksResultEl.textContent = 'Type a percentage to check Table 8.1 grade';
    return;
  }
  const grade = marksToGrade(val);
  if (!grade) {
    quickMarksResultEl.textContent = 'Enter a mark between 0 and 100';
    return;
  }
  const entry = GRADING_SCALE.find((g) => g.grade === grade);
  quickMarksResultEl.textContent = `${Math.round(Number(val))}% → ${grade} (${entry.gpa.toFixed(1)} GPV)`;
});

specSelectEl.addEventListener('change', (e) => {
  state.specId = e.target.value;
  state.addedOptionalCodes = [];
  currentModules = buildModulesForState();
  saveState();
  renderSpecPanel();
  renderModules();
  renderSummary();
});

addOptionalBtnEl.addEventListener('click', () => {
  const code = optionalSelectEl.value;
  if (!code || state.addedOptionalCodes.includes(code)) return;
  state.addedOptionalCodes.push(code);
  currentModules = buildModulesForState();
  saveState();
  renderModules();
  renderSummary();
});

addModuleBtnEl.addEventListener('click', () => {
  currentModules.push({
    id: crypto.randomUUID(),
    code: '',
    name: '',
    credits: 2,
    grade: '',
    marks: '',
    nonGpa: false,
    repeated: false,
  });
  if (state.mode === 'custom') state.customModules = currentModules;
  saveState();
  renderModules();
  renderSummary();
  const inputs = modulesListEl.querySelectorAll('.module-name-input');
  inputs[inputs.length - 1]?.focus();
});

clearGradesBtnEl.addEventListener('click', () => {
  if (state.mode === 'custom') {
    currentModules = currentModules.map((m) => ({
      ...m,
      grade: '',
      marks: '',
      repeated: false,
    }));
    state.customModules = currentModules;
  } else {
    for (const mod of currentModules) {
      mod.grade = '';
      mod.marks = '';
      mod.repeated = false;
      if (mod.code) {
        delete state.savedGrades[mod.code];
        delete state.savedMarks[mod.code];
        delete state.savedRepeats[mod.code];
      }
    }
  }
  saveState();
  renderModules();
  renderSummary();
  showToast('Cleared grades for current view.');
});

// Print / Save PDF
printReportBtn.addEventListener('click', () => {
  printDateEl.textContent = new Date().toLocaleDateString();
  const namePart = state.studentName ? `Student: ${state.studentName}` : 'Student: —';
  const idxPart = state.studentIndex ? `Reg. No: ${state.studentIndex}` : '';
  const modeInfo = PRESET_MODES.find((m) => m.id === state.mode)?.label || state.mode;
  printStudentMetaEl.textContent = [namePart, idxPart, `View: ${modeInfo}`]
    .filter(Boolean)
    .join('  •  ');
  window.print();
});

// Backup / Restore / Share Link
exportBackupBtn.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `rusl-agri-gpa-backup-${stamp}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Backup JSON downloaded.');
});

importBackupInput.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    state = normalizeState(parsed);
    currentModules = buildModulesForState();
    saveState();
    applyTheme();
    syncEntryModeUI();
    studentNameInput.value = state.studentName || '';
    studentIndexInput.value = state.studentIndex || '';
    renderModes();
    renderSpecPanel();
    renderModules();
    renderSummary();
    showToast('Backup restored.');
  } catch {
    showToast('Invalid backup file.');
  } finally {
    importBackupInput.value = '';
  }
});

copyShareBtn.addEventListener('click', async () => {
  try {
    const shareObj = {
      mode: state.mode,
      specId: state.specId,
      savedGrades: state.savedGrades,
      savedMarks: state.savedMarks,
      savedRepeats: state.savedRepeats,
      customModules: state.mode === 'custom' ? state.customModules : [],
      addedOptionalCodes: state.addedOptionalCodes,
    };
    const encoded = encodeSharePayload(shareObj);
    const shareUrl = `${window.location.origin}${window.location.pathname}#share=${encoded}`;
    await navigator.clipboard.writeText(shareUrl);
    showToast('Shareable link copied to clipboard.');
  } catch {
    showToast('Copy unavailable here — use Backup to export a JSON file.');
  }
});

// Planner inputs
syncFromCalcBtn.addEventListener('click', () => {
  const summary = calculateGpaSummary(currentModules);
  plannerCurGpaInput.value = summary.formattedGpa;
  plannerCurCreditsInput.value = String(summary.gpaCredits);
  const estTotalGpaCredits = 114;
  plannerRemCreditsInput.value = String(Math.max(0, estTotalGpaCredits - summary.gpaCredits));
  renderPlanner();
  showToast('Synced GPA and credits from Calculator.');
});

[
  plannerCurGpaInput,
  plannerCurCreditsInput,
  plannerRemCreditsInput,
  plannerCustomTargetInput,
].forEach((input) => input.addEventListener('input', renderPlanner));

// Medals filter
medalsFilterAllBtn.addEventListener('click', () => {
  state.medalsFilter = 'all';
  saveState();
  renderHonoursPage();
});
medalsFilterSpecBtn.addEventListener('click', () => {
  state.medalsFilter = 'spec';
  saveState();
  renderHonoursPage();
});

// ==================== INITIALIZE ====================
applyTheme();
syncEntryModeUI();
renderReferenceTables();
renderModes();
renderSpecPanel();
renderModules();
renderSummary();
renderPlanner();
renderHonoursPage();
renderSpecializationsPage();
switchPage(state.activePage);
