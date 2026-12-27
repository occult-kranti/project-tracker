window.PM_ALONE = !window.claude?.use; // true outside Claude, where everything stays in this browser
// Outside Claude there is no page database, so ticks, notes and settings are kept in this browser.
if (!window.claude?.use) {
  window.__local = true;
  const read = () => { try { return JSON.parse(localStorage.getItem("project-manager") || "{}"); } catch { return {}; } };
  let listen = () => {};
  const tell = () => listen({ docs: Object.entries(read()).map(([id, d]) => ({ id, data: () => d })) });
  const db = {
    collection: () => ({ onSnapshot: (f) => { listen = f; tell(); return () => { listen = () => {}; }; } }),
    doc: (path) => ({ set: async (value) => { localStorage.setItem("project-manager", JSON.stringify({ ...read(), [path.split("/")[1]]: value })); tell(); } }),
  };
  window.claude = { ...window.claude, use: async (name) => name === "db" ? db : null };
}
