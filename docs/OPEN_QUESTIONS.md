# Open questions and unverified items

Recorded while building the first website draft (2026-12-06). Resolve with the module owner, then update the site text and remove the item here.

## Module 1 (Sangmin)
- ~~Live dashboard did not show the redesign.~~ Resolved 2026-12-06: the site now embeds the revised workbook `bay_area_rent_commute_explorer_revised`. It was checked live: trendline removed, legend reads Meets both criteria / Does not meet criteria, and cards show ✓/✗ with reasons. The old workbook `bay_area_rent_commute_explorer` is no longer used by the site.
- In the revised version, the legend label "Does not meet criteria" is truncated ("Does not meet crite…") at the published size.
- The City 2 and City 3 cards still show internal scrollbars, and the bottom "Preference Status" line sits right at the card edge, where it can be partly clipped.

## Module 2 (Arya)
- The study example "Berkeley 29.60%" has not been verified in the final dashboard, so it is not used on the site.
- Confirm which other study-proposed changes made it into the final version beyond those listed in `USABILITY_FINDINGS.md`.

## Module 3 (Kenneth)
- Tooltips were not inspected (automated testing cannot hover inside the cross-origin Tableau iframe).
- Some line-end labels in "Your cities in dollars" can overlap. This is stated on the site as a known remaining issue.
- In headless Chrome, some dashboard text rendered in a serif fallback font. Check in a normal browser whether this is a font setting in the workbook.

## Whole team
- **Team & contributions** (About section, `id="team"`) uses the breakdown Sangmin supplied on 2026-12-06. Arya and Kenneth should each confirm their own entry. Video and presentation roles are not listed yet.
- **Design evolution** step 1 ("Midterm prototypes") is deliberately generic. If the team wants to name specific midterm-to-final changes beyond the usability table, each owner should supply them; none are documented in `docs/`.
- **ACS Data Profiles API link:** the site says city-level ACS values are "available through" the 2024 ACS 5-Year Data Profiles API. If the team actually pulled the data from that API, the wording can be strengthened. If the data came from data.census.gov downloads instead, adjust it.
- The Zillow Research link (`https://www.zillow.com/research/data/`) returns HTTP 403 to automated requests (bot protection), so it could not be checked from the command line. Confirm it opens in a normal browser.
- Usability priorities on the site now match each module's original MoSCoW table. Some site rows combine several findings that share the same priority (e.g. Module 2 "ranking; labels unclear" = original F2, F3 and F5, all Should Have).
- Demo video URL: not yet available (`demoVideoUrl` in `public/js/config.js`).
- The Sunnyvale cross-module example (Module 1: $3,391, 23.0 min; Module 2: 21.86%; Module 3: $3,932, +23%) was checked against the live dashboards on 2026-12-06. Re-check it if any workbook is republished.
