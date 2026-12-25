// Loaded in <head> so the right colours are set before anything is drawn.
const systemLight = window.matchMedia("(prefers-color-scheme: light)");
let chosen = null;
try { chosen = localStorage.getItem("writch-theme"); } catch { /* storage is blocked */ }

function currentTheme() {
  if (chosen === "light" || chosen === "dark") return chosen;
  return systemLight.matches ? "light" : "dark";
}

function showTheme() {
  const theme = currentTheme();
  document.documentElement.dataset.theme = theme;
  const button = document.querySelector(".theme");
  if (!button) return;
  button.textContent = `[theme: ${theme}]`;
  button.setAttribute("aria-label", `Theme: ${theme}. Switch theme`);
}

showTheme();
systemLight.addEventListener("change", showTheme);
document.addEventListener("DOMContentLoaded", () => {
  showTheme();
  document.querySelector(".theme").addEventListener("click", () => {
    chosen = currentTheme() === "light" ? "dark" : "light";
    try { localStorage.setItem("writch-theme", chosen); } catch { /* lasts for this visit */ }
    showTheme();
  });
});
