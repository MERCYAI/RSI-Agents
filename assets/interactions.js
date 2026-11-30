/* Progressive enhancement: the full explanations remain readable without JS. */
(() => {
  "use strict";

  function initializeExplorers() {
    document.querySelectorAll("[data-rsi-explorer]").forEach((explorer) => {
      if (explorer.dataset.initialized === "true") return;
      const controls = explorer.querySelector(".rsi-tabs");
      const buttons = [...explorer.querySelectorAll(".rsi-tab")];
      const panels = [...explorer.querySelectorAll(".rsi-panel")];
      if (!controls || !buttons.length || buttons.length !== panels.length) return;
      const panelById = new Map(panels.map((panel) => [panel.id, panel]));
      if (buttons.some((button) => !button.id || !panelById.has(button.dataset.panel))) return;

      function activate(button, moveFocus = false) {
        buttons.forEach((candidate) => {
          const selected = candidate === button;
          candidate.setAttribute("aria-selected", String(selected));
          candidate.tabIndex = selected ? 0 : -1;
          panelById.get(candidate.dataset.panel).hidden = !selected;
        });
        if (moveFocus) button.focus();
      }

      controls.setAttribute("role", "tablist");
      buttons.forEach((button, index) => {
        const panel = panelById.get(button.dataset.panel);
        button.setAttribute("role", "tab");
        button.setAttribute("aria-controls", panel.id);
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", button.id);
        panel.tabIndex = 0;
        button.addEventListener("click", () => activate(button));
        button.addEventListener("keydown", (event) => {
          let target;
          if (event.key === "ArrowRight") target = (index + 1) % buttons.length;
          else if (event.key === "ArrowLeft") target = (index - 1 + buttons.length) % buttons.length;
          else if (event.key === "Home") target = 0;
          else if (event.key === "End") target = buttons.length - 1;
          else return;
          event.preventDefault();
          activate(buttons[target], true);
        });
      });
      activate(buttons[0]);
      controls.hidden = false;
      explorer.classList.add("is-enhanced");
      explorer.dataset.initialized = "true";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeExplorers, { once: true });
  } else {
    initializeExplorers();
  }
})();
