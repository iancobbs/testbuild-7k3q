// Loads the Bangle backend (shared Steady Hand ID sign-in + Bangle data) and tells the app when ready.
// If anything fails to load, the app simply stays in its current demo mode.
(async () => {
  try {
    const mod = await import("./bangle-firebase.js?v=23");
    const BB = mod.BangleBackend;
    window.BangleBackend = BB;
    // Don't create a guest account just for opening the page; reuse a saved session if there is one.
    const s = await BB.init({ autoGuest: false, live: window.BANGLE_LIVE_BACKEND === true });
    window.BangleBackendState = s;
  } catch (e) {
    window.BangleBackend = null;
    window.BangleBackendState = { mode: "demo", demoReason: "backend failed to load" };
  }
  window.dispatchEvent(new Event("bangle-backend-ready"));
})();
