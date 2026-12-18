const THEME_STORAGE_KEY = "urban-slate-theme";
const DSA_STORAGE_KEY = "urban-slate-dsa-problems-v1";
function resolveIsDark(mode, systemPrefersDark) {
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return systemPrefersDark;
}
function parseStoredTheme(value) {
  if (value === "light" || value === "dark" || value === "system") {
    return value;
  }
  return "system";
}
export {
  DSA_STORAGE_KEY,
  THEME_STORAGE_KEY,
  parseStoredTheme,
  resolveIsDark
};
