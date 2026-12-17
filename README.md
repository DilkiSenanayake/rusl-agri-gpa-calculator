# RUSL Agriculture GPA Calculator

A modern, responsive GPA calculator built specifically for the **Faculty of Agriculture, Rajarata University of Sri Lanka (BSc Hons Agriculture)** based on the **2021–2025 Prospectus**.

## Features

- **Official RUSL Agriculture Grading Scale (Table 8.1):** `A+` (≥ 85, 4.0) down to `D` (40–44, 1.3) and `F` (< 40, 0.0).
- **Degree Class Indicator (Table 8.3):** Live standing display for First Class (`≥ 3.70`), Second Class Upper (`3.30–3.69`), Second Class Lower (`3.00–3.29`), Pass (`2.00–2.99`), and Scholastic Probation (`< 2.00`), plus `128` graduation credit tracking.
- **Core Programme Presets (`Y1S1` – `Y3S1`):** Pre-loaded with all core modules and credits.
- **All 8 Specializations (`Y3S2` – `Y4S2`):** Compulsory courses, optional elective picker, Industrial Training (`4202`), and Research Project (`4201`).
- **Non-GPA (`**`) Support:** Courses marked with `**` in the prospectus (e.g., `EG 1101`, `IT 1101`, `AS 1101`, `ES 1102`, `AF 3102`, `CC 3201`) count toward earned credits when passed but are automatically excluded from GPA calculations.
- **Saved Locally:** Grades are automatically saved in `localStorage` and preserved when switching between single-semester and cumulative views.

## Project Structure

```text
rusl-agri-gpa-calculator/
├── index.html          # Main application page
├── styles.css          # Dark theme UI & responsive layout
├── src/
│   ├── app.js          # DOM rendering, state, and localStorage persistence
│   ├── curriculum.js   # Core semesters (Y1S1–Y3S1) & 8 specialization tracks
│   └── gpa.js          # Official grading scale, class thresholds, & GPA math
├── tests/
│   └── gpa.test.mjs    # Automated unit tests (Node built-in test runner)
└── package.json
```

## Run Locally & Test

No build step or external dependencies are required.

```bash
# Run unit tests (Node.js 18+)
npm test

# Serve locally
npx serve .
```

## Publish on GitHub & Deploy Live (Free)

### 1. Push to GitHub
Create a new repository on GitHub (for example `rusl-agri-gpa-calculator`), then run inside this folder:

```bash
git init
git add .
git commit -m "Initial commit: RUSL Agriculture GPA Calculator"
git branch -M main
git remote add origin https://github.com/<your-username>/rusl-agri-gpa-calculator.git
git push -u origin main
```

### 2. Publish with GitHub Pages
1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Within 1–2 minutes, your site will be live at:
   `https://<your-username>.github.io/rusl-agri-gpa-calculator/`

*(Alternatively, connect the GitHub repository to **Vercel** or **Cloudflare Pages** for instant previews and custom domain support.)*

## Disclaimer

Course codes, credits, and grading rules are taken from the **Faculty of Agriculture Prospectus (2021–2025)**. Always verify final graduation requirements and official results with the Faculty Examination Branch / MIS.
