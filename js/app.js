(() => {
  const basicInput = document.querySelector("#basicTheme");
  const premiumInput = document.querySelector("#theme");

  function setThemeState(input, enabled) {
    input.checked = enabled;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }

  basicInput.addEventListener("change", () => {
    const isDark = basicInput.checked;
    document.querySelector(".basic-card").classList.toggle("dark-preview", isDark);
    document.querySelector(".basic-card").setAttribute("data-theme", isDark ? "dark" : "light");
  });

  premiumInput.addEventListener("change", () => {
    const isDark = premiumInput.checked;
    document.querySelector(".premium-card").classList.toggle("dark-preview", isDark);
    document.querySelector(".premium-card").setAttribute("data-theme", isDark ? "dark" : "light");
  });

  // Both switches control their own preview, so the two designs can be compared independently.
  document.querySelectorAll(".basic-switch,.premium-toggle").forEach(label => {
    label.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        if (event.target.tagName.toLowerCase() !== "input") {
          event.preventDefault();
          const input = label.querySelector("input") || document.getElementById(label.htmlFor);
          if (input) setThemeState(input, !input.checked);
        }
      }
    });
  });
})();