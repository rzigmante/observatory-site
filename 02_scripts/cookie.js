console.log("Slapukų kodas užkrautas!");

function initCookieConsent() {
  const banner = document.getElementById("cookie-banner");
  const modal = document.getElementById("cookie-modal");
  const acceptAllBtn = document.getElementById("accept-all");
  const customizeBtn = document.getElementById("customize");
  const form = document.getElementById("cookie-form");

  // Tikriname, ar vartotojas jau pasirinko
  const consentGiven = localStorage.getItem("cookieConsentGiven");
  const analyticsEnabled =
    localStorage.getItem("cookieConsentStatistics") === "true";

  if (!consentGiven && banner) {
    banner.style.display = "block";
  }

  // Pasirinkimas "Sutinku su visku"
  acceptAllBtn?.addEventListener("click", () => {
    localStorage.setItem("cookieConsentGiven", "true");
    localStorage.setItem("cookieConsentStatistics", "true");
    banner.style.display = "none";
    loadGoogleAnalytics();
  });

  // Pasirinkimas "Pasirinkti nustatymus"
  customizeBtn?.addEventListener("click", () => {
    modal.classList.remove("hidden");
  });

  // Formos pateikimas
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const analyticsCheckbox = form.elements["analytics"];
    const accepted = analyticsCheckbox?.checked || false;

    localStorage.setItem("cookieConsentGiven", "true");
    localStorage.setItem("cookieConsentStatistics", accepted.toString());

    modal.classList.add("hidden");
    banner.style.display = "none";

    if (accepted) {
      loadGoogleAnalytics();
    }
  });

  // Jei jau yra sutikimas ir įjungta statistika – įkeliame GA
  if (consentGiven === "true" && analyticsEnabled) {
    loadGoogleAnalytics();
  }

  // Google Analytics įkėlimo funkcija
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

      ga("create", "G-HPQ9K0XF5M", "auto"); // ← pakeisk savo GA ID
      ga("send", "pageview");
    }
  }
}

initCookieConsent();
