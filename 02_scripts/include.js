// scripts/include.js
document.addEventListener("DOMContentLoaded", () => {
  const includes = document.querySelectorAll("[data-include]");

  // Įkeliam visus komponentus
  Promise.all(
    Array.from(includes).map(async (el) => {
      const file = el.getAttribute("data-include");
      try {
        const resp = await fetch(file);
        if (resp.ok) {
          const content = await resp.text();
          el.innerHTML = content;
        } else {
          el.innerHTML = "<!-- Nepavyko įkelti komponento: " + file + " -->";
        }
      } catch (err) {
        el.innerHTML = "<!-- Klaida įkeliant komponentą: " + file + " -->";
      }
    })
  ).then(() => {
    // Vykdome tik jei funkcija egzistuoja
    if (typeof initCookieConsent === "function") {
      // Tikriname, ar vartotojas jau davė sutikimą
      const consentGiven = localStorage.getItem("cookieConsentGiven");
      if (!consentGiven) {
        initCookieConsent();
      } else {
        // Jei sutikimas jau duotas, galime paslėpti banner
        const banner = document.getElementById("cookie-banner");
        if (banner) banner.style.display = "none";
      }
    }
  });
});
