(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "theme";
  let toggle;
  let preference = readPreference();

  function readPreference() {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }

  function applyTheme() {
    const systemDefault = systemTheme.matches ? "dark" : "light";
    const theme = preference === "light" || preference === "dark" ? preference : systemDefault;

    root.dataset.theme = theme;
    toggle?.setAttribute("aria-pressed", String(theme === "dark"));
  }

  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.querySelector(".theme-toggle");
    applyTheme();
    toggle.hidden = false;

    toggle.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme();

      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // The current page still uses the selected theme.
      }
    });
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      preference = readPreference();
      applyTheme();
    }
  });
})();
