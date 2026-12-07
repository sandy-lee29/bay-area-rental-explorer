# Where Should I Rent?
## Exploring Rental Affordability and Commute Tradeoffs in the Bay Area
UC Berkeley MIDS W209 Data Visualization, Fall 2026. Team: Sangmin Lee, Arya Kapoor, Kenneth Choi.

## Goal and audience
Current and prospective Bay Area renters comparing city-level rent costs, commuting patterns, affordability relative to local incomes, and historical rent changes. Support user-defined priorities rather than prescribing a universal best city. Not a listing finder, personalized commute calculator, home-price analysis or individual household affordability tool.

## Site structure and design
Single-page data-first narrative: Home → Rent & Commute → Rental Affordability → Rent Trends → Usability → About & Data. Navigation anchors, short introductory text, three embedded dashboards, concise interpretation and caveats, team names, sources and methods, tool choices, future work. Optional demo link only once available. Use restrained neutral backgrounds, deep green/slate accents, readable typography, generous width, minimal ornament. No fabricated graphics, no mandatory hero photo. Reference organization (not designs): https://209-ev-project.vercel.app/ and https://datasci-209-spring-2026-project-tea-alpha.vercel.app/#hypothesis-3 .

## Module 1: Rent & Commute Explorer — Sangmin Lee
URL: https://public.tableau.com/app/profile/sangmin.sandy.lee/viz/bay_area_rent_commute_explorer/RentCommuteDashboard
Question: Which cities fit my rent budget and maximum average commute time?
70 cities; 2024 average monthly Zillow ZORI; ACS 2024 five-year mean commute time. Scatter plot: rent on x, mean commute on y; each dot is a city. Users adjust rent budget and maximum commute, filter preference match, hover, and select up to three cities for side-by-side cards. Green unselected cities meet both criteria; gray unselected cities do not. Orange/red/pink identify selected cities independently of match status. Cards show name, rent, commute and status: Meets both criteria, Over rent budget, Over commute limit, Exceeds both limits, with check/cross symbols. User confirmed redesign implemented: clarified legend/instructions, removed trendline, added card indicators and reasons. Dashboard design size 1200 × 900 (verify final rendered size). Commute is residents' mean one-way commute, not travel time to a specific workplace. Takeaway: changing priorities changes the set of matching cities; no universal best city.

## Module 2: Rental Affordability Explorer — Arya Kapoor
URL: https://public.tableau.com/app/profile/arya.kapoor6521/viz/BayAreaRentalAffordability2024/BayAreaAffordability
Question: Does higher rent necessarily mean lower affordability relative to local income?
70 cities; 2024 typical monthly ZORI rent, ACS 2024 five-year median household income. Ratio (%) = 12 × typical monthly rent / median annual household income × 100. Ranked horizontal bars ascending by ratio, 30% vertical guide, scatter plot income x and rent y. Colors identify East Bay, North Bay, Peninsula/SF, South Bay. Subregion and Compare cities filters apply together; select All cities for full subregion; toolbar Revert resets. Final screenshot confirms sorted bars, both filters default All, instructions, reference guide and readable chart labels. Example final screenshot values: Lafayette 16.90%, Dublin 17.15%, Fremont 20.33%, Sunnyvale 21.86%. Study examples: Berkeley $2,666 rent, $108,092 income, 29.60%; Sunnyvale $3,391 rent and 21.86%. Verify study values in final dashboard before highlighting. Higher monthly rent need not imply higher rent-to-income ratio. Metric is area-level, not actual household rent burden; income includes all households, not just renters. 30% is contextual, not an individual affordability determination.

## Module 3: Historical Rent Trends — Kenneth Choi
URL: https://public.tableau.com/app/profile/kenneth.choi/viz/BayAreaHousingTrends_17948673341600/HousingTrends
Question: How have rents changed across cities and subregions since 2020?
60 cities with full monthly ZORI records Jan 2020–Aug 2026; rent only, no income or commute. Final screenshot KPIs: $3,348 median rent across 60 cities in Aug 2026; +24.6% typical city's change since Jan 2020; +6.0% typical city's change over past 12 months. Do not call these population-weighted stats. Four small multiples (East Bay 24, North Bay 12, Peninsula/SF 13, South Bay 11): percent change since Jan 2020, dark subregion median, colored selected cities, gray other cities. Dollar time-series compares selected cities and Bay Area median; shaded 2024 period connects modules. Ranked chart with ranking and change-period controls; clicking city selects City 1. Three comparison cards show current rent, change since Jan 2020, last 12 months, months below Jan 2020 rent. Scatter plot compares **2024 average monthly rent** with percent change since Jan 2020 (not current rent on x). Screenshot examples Aug 2026: Oakland $2,735/+10%; Fremont $3,375/+22%; Sunnyvale $3,932/+23%. Screenshot confirms Start Here guide, chart notes, selected-city highlighting, cards and rent-not-home-price clarification; some line-end labels still overlap. Verify tooltips live. Historical change is descriptive, not a forecast. Ten cities omitted for missing monthly records; different coverage from Modules 1/2.

## Data and methods
Zillow Observed Rent Index (ZORI): https://www.zillow.com/research/data/ — repeat-rent index for typical market rents; not individual listings or actual household rent payments. Modules 1/2 use 2024 monthly average, Module 3 monthly observations 2020–2026.
ACS 2024 5-Year Estimates: https://www.census.gov/programs-surveys/acs — estimates based on 2020–2024 data; median household income and mean commute time. Combined at city/place level. Do not invent matching algorithms, exact Census variable IDs, missing data rules beyond stated coverage, or weighting methodology. Confirm details with owners if needed. City-level data hides neighborhood/property variation. Explain different time windows and city coverage. The three Tableau workbooks are independent; filters do not synchronize.

## Tools and contributions
Tableau for interactive parameters, filters, marks, tooltips, comparisons and Public embeds. GitHub for version control/collaboration; Vercel for web hosting and deployment. Sangmin Module 1 + initial site integration; Arya Module 2; Kenneth Module 3; all tested and refined their modules. Website/video/presentation contributions are provisional until team confirms.

## Future possibilities
Geographic context/reference map, transit accessibility, bedrooms/bathrooms, neighborhood-level rents, more flexible comparisons, personalized affordability and commute analysis. Not implemented features.
