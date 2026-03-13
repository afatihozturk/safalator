document.addEventListener("DOMContentLoaded", () => {
  browser.storage.local.get("targetLang").then(result => {
    document.getElementById("lang").value = result.targetLang || "tr";
  });

  document.getElementById("save").addEventListener("click", () => {
    const lang = document.getElementById("lang").value;
    browser.storage.local.set({ targetLang: lang }).then(() => window.close());
  });
});
