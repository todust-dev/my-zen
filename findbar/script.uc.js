(function() {
  const attached = new WeakSet();

  const attach = (findbar) => {
    const target = findbar?.querySelector(".found-matches");
    if (!target || attached.has(target)) return;
    attached.add(target);

    const overwrite = () => {
      if (target.hidden || !target.dataset.l10nArgs) return;
      const { current, total } = JSON.parse(target.dataset.l10nArgs);
      if (total < 0) return;

      const trimmed = `${current} / ${total}`;
      target.removeAttribute("data-l10n-id");
      target.getAttribute("value") !== trimmed && target.setAttribute("value", trimmed);
    };

    new MutationObserver(overwrite).observe(target, {
      attributes: true,
      attributeFilter: ["data-l10n-args", "value"],
    }); overwrite();
  };

  document.addEventListener("findbaropen", ({ target }) => attach(target), true);
  gBrowser.tabs.forEach(tab => attach(gBrowser.getCachedFindBar(tab)));
})();
