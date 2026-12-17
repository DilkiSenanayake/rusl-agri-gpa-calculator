# RUSL Agriculture GPA Hub

A multi-page web application built for the **Faculty of Agriculture, Rajarata University of Sri Lanka (BSc Hons Agriculture)** based on the **2021–2025 Prospectus**.

## Features

- **Agriculture Theme (Default Light Mode + Dark Mode Toggle):** Fresh botanical daylight UI by default with a 1-click Dark Mode toggle saved locally.
- **GPA Calculator (Core & All 8 Specializations):** Pre-loaded with Core Programme (`Y1S1`–`Y3S1`), all 8 Specialization tracks (`Y3S2`–`Y4S2`), optional electives, and `**` Non-GPA handling.
- **Marks-to-Grade Helper:** Switch between letter grades (`A+`–`F`) or raw percentage marks (`0–100%`), plus a quick inline converter based on **Table 8.1**.
- **Gold Medal & Repeat Rules Checker:** Automatically warns on `"F"` grades (repeat capped at `"C"`), tracks referred credits against the **6-credit First Class limit** (Section 8.3), and checks **1st-attempt Gold Medal eligibility** (Section 9.1).
- **Target GPA Planner:** Sync your current GPA & credits to calculate the exact average GPA and grades needed in remaining semesters for **First Class (3.70+)**, **Second Class Upper (3.30+)**, **Second Class Lower (3.00+)**, or a custom goal.
- **Medals, Prizes & Dean's List:** Interactive tracker for all **14 Faculty Gold Medals**, **4 annual Faculty Awards**, and the **7 Dean's List criteria** (Section 9.0).
- **Specialization Process & Benefits Guide:** Step-by-step progression timeline (Sections 6.0 & 7.0) and career/lab benefits for all 8 specializations (Section 2.4).
- **Print / Save PDF & Backup / Share Link:** Generate a clean printable GPA report, export/restore JSON backups, or copy a shareable link to transfer grades between devices.

## Project Structure

```text
rusl-agri-gpa-calculator/
├── index.html          # Multi-page app shell & print report layout
├── styles.css          # Light/dark agriculture themes & print CSS
├── src/
│   ├── app.js          # Multi-page UI, marks helper, planner, backup/share
│   ├── curriculum.js   # Core semesters (Y1S1–Y3S1) & 8 specialization tracks
│   ├── gpa.js          # Official grading scale, target GPA, repeat rules
│   └── honoursData.js  # 14 Gold Medals, Dean's List & specialization guide
├── tests/
│   └── gpa.test.mjs    # Automated unit tests
└── package.json
```

## Run Locally & Test

```bash
# Run unit tests (Node.js 18+)
npm test

# Serve locally
npx serve .
```

## Push Updates to GitHub / Vercel

```bash
git add .
git commit -m "Add light/dark theme, target planner, medals, Dean's List, and specializations pages"
git push
```

Vercel will automatically rebuild and update your live website within ~1 minute after `git push`.
