document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("enabled-toggle");
  const toggleLabel = document.getElementById("toggle-label");

  // Load saved state
  browser.storage.local.get(["targetLang", "enabled"]).then(result => {
    document.getElementById("lang").value = result.targetLang || "tr";
    const isEnabled = result.enabled !== false; // default: true
    toggle.checked = isEnabled;
    toggleLabel.textContent = isEnabled ? "On" : "Off";
  });

  toggle.addEventListener("change", () => {
    const isEnabled = toggle.checked;
    toggleLabel.textContent = isEnabled ? "On" : "Off";
    browser.storage.local.set({ enabled: isEnabled });
  });

  document.getElementById("save").addEventListener("click", () => {
    const lang = document.getElementById("lang").value;
    browser.storage.local.set({ targetLang: lang }).then(() => window.close());
  });
});
