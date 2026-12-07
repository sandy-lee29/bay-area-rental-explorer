# Project instructions

This is the UC Berkeley MIDS W209 Fall 2026 team website, Where Should I Rent?
Before implementing or changing content, read `docs/PROJECT_BRIEF.md`, `docs/ASSIGNMENT_REQUIREMENTS.md`, and `docs/USABILITY_FINDINGS.md`. Optional original evidence is in the ignored `reference/` directory if present; never publish it or copy participant records or contact information into public files.

## Architecture
- Static HTML, CSS and minimal vanilla JavaScript. No React, Next.js, backend, database, or package dependencies unless approved.
- All deployable assets live in `public/`; entry point `public/index.html`. Keep documentation outside the served directory. Vercel Framework Preset Other, output directory public, no build command required.
- Use official Tableau Public embedding (check https://help.tableau.com/current/api/embedding_api/en-us/index.html). Keep all three dashboards interactive, independent, and readable. Keep toolbar/Revert available and provide direct fallback links. Test module-specific heights and mobile fallback; do not crop or replace with screenshots.
- Centralize URLs and settings; clearly mark module sections. Prefer simple, accessible, semantic HTML and consistent shared CSS. No invented charts or values.

## Team and workflow
- Sangmin: Module 1 and initial website integration; Arya: Module 2; Kenneth: Module 3. Contribution breakdown is provisional.
- Preserve other contributors' changes. Work on feature branches after initial setup; use pull requests. Inspect git status and diff before commits.
- Do not push, deploy, install global software, or overwrite unrelated files without approval.
- Never add private materials, emails, credentials, raw usability notes, or hidden secrets to the website or Git. Do not use unlicensed imagery.
- Distinguish observed findings from proposed improvements. No claims of post-redesign validation. Ask or record unresolved factual issues in documentation.
- Update README with actual local launch instructions, module edit locations, Git workflow, and deployment settings. Local server: `python3 -m http.server 8000 --directory public`.
- Before handoff, test navigation, all three embeds, toolbar, selectors/filters, desktop and narrow layouts, fallback links and console errors. Report what was actually tested versus unverified.
