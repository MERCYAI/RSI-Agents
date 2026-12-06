/* Keep wide equations and diagrams reachable without shrinking their text. */
(() => {
  "use strict";

  function enhanceReadingLayout() {
    const regions = [...document.querySelectorAll(".math.display, .rsi-diagram")];
    const hints = new Map();
    regions.forEach((region) => {
      const existing = region.nextElementSibling;
      const hint = existing?.matches(".rsi-diagram-hint") ? existing : document.createElement("span");
      hint.className = "rsi-scroll-hint";
      hint.hidden = true;
      hint.textContent = region.matches(".math.display")
        ? "长公式可左右滑动；键盘聚焦后可用左右方向键查看。"
        : "流程图可左右滑动；键盘聚焦后可用左右方向键查看。";
      region.after(hint);
      hints.set(region, hint);
    });

    function update() {
      regions.forEach((region) => {
        const overflow = region.scrollWidth > region.clientWidth + 2;
        hints.get(region).hidden = !overflow;
        if (overflow) {
          region.tabIndex = 0;
          region.setAttribute("role", "region");
          region.setAttribute("aria-label", region.matches(".math.display")
            ? "数学公式，可左右滚动" : "流程图，可左右滚动");
        } else {
          region.removeAttribute("tabindex");
          region.removeAttribute("role");
          region.removeAttribute("aria-label");
        }
      });
    }

    let frame;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    regions.forEach((region) => resize.observe(region));
    const mutation = new MutationObserver(schedule);
    regions.forEach((region) => mutation.observe(region, {childList: true, subtree: true}));
    if (document.fonts) document.fonts.ready.then(schedule);
    window.addEventListener("load", schedule, {once: true});
    schedule();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", enhanceReadingLayout, {once: true});
  } else {
    enhanceReadingLayout();
  }
})();
