// scripts/include.js
document.addEventListener("DOMContentLoaded", () => {
  const includes = document.querySelectorAll("[data-include]");

  Promise.all(
    Array.from(includes).map(async (el) => {
      const file = el.getAttribute("data-include");
      const resp = await fetch(file);
      if (resp.ok) {
        const content = await resp.text();
        el.innerHTML = content;
      } else {
        el.innerHTML = "<!-- Nepavyko įkelti komponento: " + file + " -->";
      }
    })
  ).then(() => {
    // Vykdom po to, kai visi komponentai įkelti
    if (typeof initCookieBanner === "function") {
      initCookieBanner();
    }
  });
});
