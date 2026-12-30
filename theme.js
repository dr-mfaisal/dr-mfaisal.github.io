/* Shared site theme. Set the dark colors in the main stylesheet. */
(() => {
  "use strict";
  const key = "faisal-portfolio-theme";
  const root = document.documentElement;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
  let choice;
  try {
    const saved = localStorage.getItem(key);
    if (saved === "dark" || saved === "light") choice = saved;
  } catch { /* Keep working when storage is unavailable. */ }

  function apply() {
    const dark = choice ? choice === "dark" : prefersDark.matches;
    root.dataset.theme = dark ? "dark" : "light";
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(dark));
    });
  }

  apply();
  prefersDark.addEventListener("change", apply);
  function setup() {
    for (const button of document.querySelectorAll("[data-theme-toggle]")) {
      button.hidden = false;
      button.addEventListener("click", () => {
        choice = root.dataset.theme === "dark" ? "light" : "dark";
        try { localStorage.setItem(key, choice); } catch { /* This page still works. */ }
        apply();
      });
    }
    apply();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup, { once: true });
  } else {
    setup();
  }
})();
