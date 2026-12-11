(function () {
  const STORAGE_KEY = "dark-mode";
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function getSavedPreference() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function savePreference(dark) {
    try {
      localStorage.setItem(STORAGE_KEY, dark ? "enabled" : "disabled");
    } catch (error) {}
  }

  function isDark() {
    return root.classList.contains("dark");
  }

  function updateButtons() {
    const dark = isDark();
    const label = dark ? "Switch to light mode" : "Switch to dark mode";

    document.querySelectorAll(".theme-toggle").forEach(function (button) {
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    });
  }

  function setDark(dark, persist) {
    root.classList.toggle("dark", dark);
    if (persist) {
      savePreference(dark);
    }
    updateButtons();
  }

  function init() {
    updateButtons();

    document.querySelectorAll(".theme-toggle").forEach(function (button) {
      button.addEventListener("click", function () {
        setDark(!isDark(), true);
      });
    });
  }

  function handleSystemChange(event) {
    if (getSavedPreference() === null) {
      setDark(event.matches, false);
    }
  }

  if (media.addEventListener) {
    media.addEventListener("change", handleSystemChange);
  } else if (media.addListener) {
    media.addListener(handleSystemChange);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
