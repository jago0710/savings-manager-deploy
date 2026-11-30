const STORAGE_KEY = "theme";

export const getStoredTheme = () => (localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light");

export const applyTheme = (theme) => {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem(STORAGE_KEY, theme);
};
