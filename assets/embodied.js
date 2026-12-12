(() => {
  "use strict";

  const normalize = (value) => value.normalize("NFKC").toLocaleLowerCase().trim();

  function enhanceCatalog(catalog) {
    const form = catalog.querySelector("[data-catalog-controls]");
    const search = catalog.querySelector("[data-catalog-search]");
    const route = catalog.querySelector("[data-catalog-route]");
    const recent = catalog.querySelector("[data-catalog-recent]");
    const reset = catalog.querySelector("[data-catalog-clear]");
    const count = catalog.querySelector("[data-catalog-count]");
    const empty = catalog.querySelector("[data-catalog-empty]");
    const hint = catalog.querySelector("[data-catalog-static]");
    const cards = Array.from(catalog.querySelectorAll("[data-catalog-card]"));
    if (!form || !search || !route || !recent || !reset || !count || !empty || !cards.length) return;
    if (catalog.dataset.enhanced === "true") return;

    const entries = cards.map((card) => ({
      card,
      search: normalize(`${card.textContent} ${card.dataset.search || ""}`),
      routes: (card.dataset.routes || "").split(/\s+/),
    }));

    function filter() {
      const terms = normalize(search.value).split(/\s+/).filter(Boolean);
      const activeRoute = route.value;
      let visible = 0;
      entries.forEach((entry) => {
        const matches = (!recent.checked || entry.card.dataset.added === recent.value) &&
          (!activeRoute || entry.routes.includes(activeRoute)) &&
          terms.every((term) => entry.search.includes(term));
        entry.card.hidden = !matches;
        if (matches) visible += 1;
      });
      count.textContent = `显示 ${visible} / ${entries.length} 篇`;
      empty.hidden = visible !== 0;
    }

    form.addEventListener("submit", (event) => event.preventDefault());
    search.addEventListener("input", (event) => {
      if (!event.isComposing) filter();
    });
    search.addEventListener("compositionend", filter);
    route.addEventListener("change", filter);
    recent.addEventListener("change", filter);
    // An in-page reading link can point to a card excluded by the current filters.
    function revealPaper(hash) {
      const card = document.getElementById(hash.slice(1));
      if (!cards.includes(card) || !card.hidden) return;
      form.reset();
      filter();
      card.scrollIntoView({block: "start"});
    }
    window.addEventListener("hashchange", () => revealPaper(location.hash));
    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (link && link.hash && link.hash === location.hash && link.pathname === location.pathname) {
        revealPaper(link.hash);
      }
    });
    reset.addEventListener("click", () => {
      form.reset();
      filter();
      search.focus();
    });
    filter();
    revealPaper(location.hash);
    catalog.dataset.enhanced = "true";
    form.hidden = false;
    if (hint) hint.hidden = true;
  }

  function init() {
    document.querySelectorAll("[data-embodied-catalog]").forEach(enhanceCatalog);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
