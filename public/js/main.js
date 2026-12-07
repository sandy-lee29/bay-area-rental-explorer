/* ==========================================================================
   Site behaviour (vanilla JS, no dependencies)
   1. Fill "Open in Tableau Public" links from SITE_CONFIG.
   2. Lazy-load each Tableau Public dashboard with the official Embedding API v3
      (<tableau-viz> web component) when its section nears the viewport.
   3. Highlight the current section in the navigation.
   4. Show the demo video link once a URL is configured.
   ========================================================================== */
(function () {
  "use strict";

  var config = window.SITE_CONFIG;
  if (!config) return;

  /* ---------- 1. Fallback links ---------- */
  document.querySelectorAll("[data-viz-link]").forEach(function (link) {
    var dashboard = config.dashboards[link.getAttribute("data-viz-link")];
    if (dashboard) link.href = dashboard.publicUrl;
  });

  /* ---------- 2. Tableau embeds ---------- */
  var TOOLBAR_HEIGHT = 27; // Tableau Public toolbar shown below the dashboard
  var libraryPromise = null;

  function loadEmbeddingLibrary() {
    if (!libraryPromise) {
      libraryPromise = new Promise(function (resolve, reject) {
        var script = document.createElement("script");
        script.type = "module";
        script.src = config.embedLibrary;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }
    return libraryPromise;
  }

  function setStatus(container, state, message) {
    var status = container.querySelector(".viz__status");
    container.setAttribute("data-state", state);
    if (status) status.textContent = message;
  }

  function linkMessage(dashboard, lead) {
    return lead + " Use the “Open in Tableau Public” link below to view " +
      dashboard.title + " directly.";
  }

  function embed(container) {
    var key = container.getAttribute("data-viz");
    var dashboard = config.dashboards[key];
    if (!dashboard || container.getAttribute("data-state")) return;

    setStatus(container, "loading", "Loading interactive dashboard…");

    loadEmbeddingLibrary().then(function () {
      var viz = document.createElement("tableau-viz");
      viz.setAttribute("src", dashboard.embedUrl);
      viz.setAttribute("toolbar", "bottom"); // keeps Undo / Revert / Download
      viz.setAttribute("hide-tabs", "");
      viz.setAttribute("device", "desktop"); // always serve the full layout
      // Explicit size: without it the viz stretches to its container.
      viz.setAttribute("width", dashboard.width + "px");
      viz.setAttribute("height", (dashboard.height + TOOLBAR_HEIGHT) + "px");

      var timer = window.setTimeout(function () {
        if (container.getAttribute("data-state") === "loading") {
          setStatus(container, "slow", linkMessage(dashboard,
            "The dashboard is taking longer than usual to load."));
        }
      }, (config.loadTimeoutSeconds || 30) * 1000);

      viz.addEventListener("firstinteractive", function () {
        window.clearTimeout(timer);
        setStatus(container, "ready", "");
      });
      viz.addEventListener("vizloaderror", function () {
        window.clearTimeout(timer);
        setStatus(container, "error", linkMessage(dashboard,
          "The dashboard could not be loaded here."));
      });

      container.querySelector(".viz__frame").appendChild(viz);
    }).catch(function () {
      setStatus(container, "error", linkMessage(dashboard,
        "The Tableau embedding library could not be loaded."));
    });
  }

  var vizContainers = document.querySelectorAll("[data-viz]");

  vizContainers.forEach(function (container) {
    var dashboard = config.dashboards[container.getAttribute("data-viz")];
    if (dashboard) {
      container.style.setProperty("--viz-width", dashboard.width + "px");
      container.style.setProperty("--viz-height", (dashboard.height + TOOLBAR_HEIGHT) + "px");
    }
  });

  if ("IntersectionObserver" in window) {
    var vizObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          vizObserver.unobserve(entry.target);
          embed(entry.target);
        }
      });
    }, { rootMargin: "800px 0px" });
    vizContainers.forEach(function (c) { vizObserver.observe(c); });
  } else {
    vizContainers.forEach(embed);
  }

  /* ---------- 3. Active navigation link ---------- */
  var navLinks = document.querySelectorAll(".site-nav a[href^='#']");
  var sections = [];
  navLinks.forEach(function (link) {
    var section = document.getElementById(link.getAttribute("href").slice(1));
    if (section) sections.push({ link: link, section: section });
  });

  function updateActiveLink() {
    var offset = window.innerHeight * 0.3;
    var current = sections[0];
    sections.forEach(function (item) {
      if (item.section.getBoundingClientRect().top <= offset) current = item;
    });
    sections.forEach(function (item) {
      if (item === current) item.link.setAttribute("aria-current", "true");
      else item.link.removeAttribute("aria-current");
    });
  }

  if (sections.length) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(function () {
          updateActiveLink();
          ticking = false;
        });
      }
    }, { passive: true });
    updateActiveLink();
  }

  /* ---------- 4. Demo video link ---------- */
  if (config.demoVideoUrl) {
    document.querySelectorAll("[data-demo-video]").forEach(function (el) {
      var link = el.querySelector("a");
      if (link) link.href = config.demoVideoUrl;
      el.hidden = false;
    });
  }
})();
