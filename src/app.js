import {
  GRADING_SCALE,
  DEGREE_CLASSES,
  calculateGpaSummary,
} from './gpa.js';
import {
  PRESET_MODES,
  SPECIALIZATIONS,
  getPresetCourses,
} from './curriculum.js';

const STORAGE_KEY = 'rusl_agri_gpa_state_v1';

const DEFAULT_STATE = {
  mode: 'y1s1',
  specId: 'ae',
  savedGrades: {},
  customModules: [
    { id: crypto.randomUUID(), code: '', name: '', credits: 2, grade: 'A', nonGpa: false },
  ],
  addedOptionalCodes: [],
};

let state = loadState();
let currentModules = buildModulesForState();

// DOM references
const modeGridEl = document.getElementById('mode-grid');
const specPanelEl = document.getElementById('spec-panel');
const specSelectEl = document.getElementById('spec-select');
const optionalPickerWrapEl = document.getElementById('optional-picker-wrap');
const optionalSelectEl = document.getElementById('optional-select');
const addOptionalBtnEl = document.getElementById('add-optional-btn');
const modulesListEl = document.getElementById('modules-list');
const addModuleBtnEl = document.getElementById('add-module-btn');
const clearGradesBtnEl = document.getElementById('clear-grades-btn');

const summaryModulesEl = document.getElementById('summary-modules');
const summaryGpaCreditsEl = document.getElementById('summary-gpa-credits');
const summaryEarnedCreditsEl = document.getElementById('summary-earned-credits');
const gpaModeTitleEl = document.getElementById('gpa-mode-title');
const summaryNoteEl = document.getElementById('summary-note');
const summaryGpaEl = document.getElementById('summary-gpa');
const summaryStandingEl = document.getElementById('summary-standing');
const gradingScaleBodyEl = document.getElementById('grading-scale-body');
const degreeClassesBodyEl = document.getElementById('degree-classes-body');

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      savedGrades: parsed.savedGrades || {},
      customModules:
        Array.isArray(parsed.customModules) && parsed.customModules.length > 0
          ? parsed.customModules
          : structuredClone(DEFAULT_STATE.customModules),
      addedOptionalCodes: Array.isArray(parsed.addedOptionalCodes)
        ? parsed.addedOptionalCodes
        : [],
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

function isSpecMode(modeId) {
  return modeId === 'spec_y3s2' || modeId === 'spec_y4' || modeId === 'full_degree';
}

function buildModulesForState() {
  if (state.mode === 'custom') {
    return state.customModules.map((mod) => ({ ...mod }));
  }

  const base = getPresetCourses(state.mode, state.specId);
  const spec = SPECIALIZATIONS[state.specId] || SPECIALIZATIONS.ae;

  // Include any optional Y3S2 electives the user explicitly added
  const optionalExtras =
    state.mode === 'spec_y3s2' || state.mode === 'full_degree'
      ? spec.optionalY3S2
          .filter((course) => state.addedOptionalCodes.includes(course.code))
          .map((course) => ({ ...course, semester: 'Y3S2 (Opt)', nonGpa: Boolean(course.nonGpa) }))
      : [];

  return [...base, ...optionalExtras].map((course) => ({
    id: course.code,
    code: course.code,
    name: course.name,
    semester: course.semester,
    credits: course.credits,
    nonGpa: Boolean(course.nonGpa),
    grade: state.savedGrades[course.code] ?? '',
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

function renderModules() {
  modulesListEl.innerHTML = '';

  currentModules.forEach((mod, index) => {
    const row = document.createElement('div');
    row.className = 'module-row';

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
    nameInput.placeholder = 'Module code & name';
    nameInput.value = mod.code ? `${mod.code} — ${mod.name}` : mod.name;
    nameInput.setAttribute('aria-label', 'Module name');
    nameInput.addEventListener('input', (e) => {
      mod.name = e.target.value;
      mod.code = '';
      if (state.mode === 'custom') {
        state.customModules = currentModules;
        saveState();
      }
    });
    nameWrap.appendChild(nameInput);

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
      if (state.mode === 'custom') {
        state.customModules = currentModules;
      }
      saveState();
      renderSummary();
    });

    const gradeSelect = document.createElement('select');
    gradeSelect.className = 'input-cell grade-select';
    gradeSelect.setAttribute('aria-label', 'Grade');
    gradeSelect.innerHTML = buildGradeOptions(mod.grade || '');
    gradeSelect.addEventListener('change', (e) => {
      mod.grade = e.target.value;
      if (state.mode === 'custom') {
        state.customModules = currentModules;
      } else if (mod.code) {
        if (mod.grade) {
          state.savedGrades[mod.code] = mod.grade;
        } else {
          delete state.savedGrades[mod.code];
        }
      }
      saveState();
      renderSummary();
    });

    const gpaToggleBtn = document.createElement('button');
    gpaToggleBtn.type = 'button';
    gpaToggleBtn.className = `gpa-toggle-btn${mod.nonGpa ? ' non-gpa' : ''}`;
    gpaToggleBtn.textContent = mod.nonGpa ? 'Non-GPA' : 'GPA';
    gpaToggleBtn.title = mod.nonGpa
      ? 'Non-GPA course (**): excluded from GPA calculation. Click to toggle.'
      : 'GPA-contributing course. Click to mark as Non-GPA.';
    gpaToggleBtn.addEventListener('click', () => {
      mod.nonGpa = !mod.nonGpa;
      if (state.mode === 'custom') {
        state.customModules = currentModules;
        saveState();
      }
      renderModules();
      renderSummary();
    });

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'remove-btn';
    removeBtn.textContent = '−';
    removeBtn.setAttribute('aria-label', `Remove ${mod.name || 'module'}`);
    removeBtn.addEventListener('click', () => {
      if (mod.semester === 'Y3S2 (Opt)' && mod.code) {
        state.addedOptionalCodes = state.addedOptionalCodes.filter((c) => c !== mod.code);
      }
      currentModules.splice(index, 1);
      if (state.mode === 'custom') {
        state.customModules = currentModules;
      }
      saveState();
      renderModules();
      renderSummary();
    });

    row.append(nameWrap, creditsInput, gradeSelect, gpaToggleBtn, removeBtn);
    modulesListEl.appendChild(row);
  });
}

function renderSummary() {
  const summary = calculateGpaSummary(currentModules);

  summaryModulesEl.textContent = String(summary.gpaModuleCount);
  summaryGpaCreditsEl.textContent = String(summary.gpaCredits);
  summaryEarnedCreditsEl.textContent = `${summary.earnedCredits} / 128`;
  summaryGpaEl.textContent = summary.formattedGpa;

  const isSingleSemester = ['y1s1', 'y1s2', 'y2s1', 'y2s2', 'y3s1', 'spec_y3s2'].includes(
    state.mode
  );
  gpaModeTitleEl.textContent = isSingleSemester ? 'Semester GPA (SGPA)' : 'Cumulative / Final GPA (FGPA)';

  summaryStandingEl.textContent = summary.standing.label;
  summaryStandingEl.className = `standing-badge ${summary.standing.tone}`;

  if (summary.hasFailedModule) {
    summaryNoteEl.textContent =
      'Note: Courses with an "F" grade must be repeated (repeat grade is capped at "C" per Prospectus 8.4).';
  } else {
    summaryNoteEl.textContent =
      '** Non-GPA courses count toward earned credits but are excluded from GPA.';
  }
}

// Event listeners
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
  if (!code) return;
  if (!state.addedOptionalCodes.includes(code)) {
    state.addedOptionalCodes.push(code);
    currentModules = buildModulesForState();
    saveState();
    renderModules();
    renderSummary();
  }
});

addModuleBtnEl.addEventListener('click', () => {
  const newMod = {
    id: crypto.randomUUID(),
    code: '',
    name: '',
    credits: 2,
    grade: '',
    nonGpa: false,
  };
  currentModules.push(newMod);
  if (state.mode === 'custom') {
    state.customModules = currentModules;
    saveState();
  }
  renderModules();
  renderSummary();
  const inputs = modulesListEl.querySelectorAll('.module-name-input');
  inputs[inputs.length - 1]?.focus();
});

clearGradesBtnEl.addEventListener('click', () => {
  if (state.mode === 'custom') {
    currentModules = currentModules.map((m) => ({ ...m, grade: '' }));
    state.customModules = currentModules;
  } else {
    for (const mod of currentModules) {
      mod.grade = '';
      if (mod.code) {
        delete state.savedGrades[mod.code];
      }
    }
  }
  saveState();
  renderModules();
  renderSummary();
});

// Initialize app
renderReferenceTables();
renderModes();
renderSpecPanel();
renderModules();
renderSummary();
