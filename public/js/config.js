/* ==========================================================================
   SITE CONFIGURATION — single source of truth for dashboard URLs and sizes.
   Edit this file (not index.html) when a Tableau workbook is republished,
   renamed, or resized.

   embedUrl  : https://public.tableau.com/views/<Workbook>/<Dashboard>
   publicUrl : the "Share" link of the viz on Tableau Public (used for the
               "Open in Tableau Public" fallback links)
   width/height : the dashboard's fixed size as set in Tableau
               (Dashboard > Size). The Tableau toolbar is added below it.
   ========================================================================== */
window.SITE_CONFIG = {
  embedLibrary:
    "https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js",

  // Seconds to wait for a dashboard before showing the "still loading" notice.
  loadTimeoutSeconds: 30,

  // Leave empty until the 2–3 minute demo video is uploaded; the link in the
  // About section stays hidden while this is "".
  demoVideoUrl: "",

  dashboards: {
    // ---- Module 1 · Rent & Commute Explorer · Sangmin Lee -------------------
    module1: {
      title: "Rent & Commute Explorer",
      embedUrl:
        "https://public.tableau.com/views/bay_area_rent_commute_explorer_revised/RentCommuteDashboard",
      publicUrl:
        "https://public.tableau.com/app/profile/sangmin.sandy.lee/viz/bay_area_rent_commute_explorer_revised/RentCommuteDashboard",
      width: 1200,
      height: 900
    },

    // ---- Module 2 · Rental Affordability Explorer · Arya Kapoor -------------
    module2: {
      title: "Rental Affordability Explorer",
      embedUrl:
        "https://public.tableau.com/views/BayAreaRentalAffordability2024/BayAreaAffordability",
      publicUrl:
        "https://public.tableau.com/app/profile/arya.kapoor6521/viz/BayAreaRentalAffordability2024/BayAreaAffordability",
      width: 1200,
      height: 650
    },

    // ---- Module 3 · Historical Rent Trends · Kenneth Choi -------------------
    module3: {
      title: "Historical Rent Trends",
      embedUrl:
        "https://public.tableau.com/views/BayAreaHousingTrends_17948673341600/HousingTrends",
      publicUrl:
        "https://public.tableau.com/app/profile/kenneth.choi/viz/BayAreaHousingTrends_17948673341600/HousingTrends",
      width: 1200,
      height: 1330
    }
  }
};
