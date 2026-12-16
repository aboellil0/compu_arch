/**
 * Shared utility script for all Computer Architecture sub-pages.
 * Defaults to clean Light theme (matching the restrained editorial style),
 * syncs theme with parent shell (index.html) via localStorage & postMessage,
 * and handles interactive quiz feedback cleanly.
 */
(function () {
  const THEME_KEY = "comp_arch_theme";

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
  }

  // Initialize theme from URL query or localStorage (default: light)
  try {
    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get("theme");
    const saved = urlTheme || localStorage.getItem(THEME_KEY) || "light";
    applyTheme(saved);
  } catch (e) {
    applyTheme("light");
  }

  // Listen for theme change messages from parent index.html
  window.addEventListener("message", function (event) {
    if (event.data && event.data.type === "SET_THEME") {
      applyTheme(event.data.theme);
      try {
        localStorage.setItem(THEME_KEY, event.data.theme);
      } catch (e) {}
    }
  });

  // Global helper for self-check quizzes
  window.checkQuizOption = function (btn, isCorrect, explanationAr) {
    const container = btn.closest(".quiz-box");
    if (!container) return;
    const buttons = container.querySelectorAll(".quiz-option");
    buttons.forEach((b) => {
      b.classList.remove("correct", "wrong");
    });
    btn.classList.add(isCorrect ? "correct" : "wrong");

    const fb = container.querySelector(".quiz-feedback");
    if (fb) {
      fb.innerHTML = explanationAr;
      fb.classList.remove("ok", "bad");
      fb.classList.add("show", isCorrect ? "ok" : "bad");
    }
  };
})();
