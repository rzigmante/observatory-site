function initCookieConsent() {
  const banner = document.getElementById("cookie-banner");
  const modal = document.getElementById("cookie-modal");
  const acceptAllBtn = document.getElementById("accept-all");
  const customizeBtn = document.getElementById("customize");
  const form = document.getElementById("cookie-form");

  const savedConsent = localStorage.getItem("cookie-consent");

  if (!savedConsent && banner) {
    banner.style.display = "block";
  }

  acceptAllBtn?.addEventListener("click", () => {
    localStorage.setItem("cookie-consent", "accepted");
    banner.style.display = "none";
    loadGoogleAnalytics();
  });

  customizeBtn?.addEventListener("click", () => {
    modal.classList.remove("hidden");
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const analyticsCheckbox = form.elements["analytics"];
    const accepted = analyticsCheckbox.checked;

    localStorage.setItem("cookie-consent", "custom");
    localStorage.setItem("analytics-enabled", accepted ? "yes" : "no");
    modal.classList.add("hidden");
    banner.style.display = "none";

    if (accepted) {
      loadGoogleAnalytics();
    }
  });

  if (
    localStorage.getItem("cookie-consent") &&
    localStorage.getItem("analytics-enabled") === "yes"
  ) {
    loadGoogleAnalytics();
  }

  function loadGoogleAnalytics() {
    if (!window.ga) {
      (function (i, s, o, g, r, a, m) {
        i["GoogleAnalyticsObject"] = r;
        i[r] =
          i[r] ||
          function () {
            (i[r].q = i[r].q || []).push(arguments);
          };
        i[r].l = 1 * new Date();
        a = s.createElement(o);
        m = s.getElementsByTagName(o)[0];
        a.async = 1;
        a.src = "https://www.google-analytics.com/analytics.js";
        m.parentNode.insertBefore(a, m);
      })(
        window,
        document,
        "script",
        "https://www.google-analytics.com/analytics.js",
        "ga"
      );

      ga("create", "G-HPQ9K0XF5M", "auto"); // <- įrašyk savo tikrą GA ID
      ga("send", "pageview");
    }
  }
}
