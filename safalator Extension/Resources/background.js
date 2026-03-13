// Safari yeniden açıldığında geçmişi temizle
browser.runtime.onStartup.addListener(() => {
  browser.storage.local.set({ history: [] });
});
