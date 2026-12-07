try {
  const savedTheme = window.localStorage.getItem("foxifile-theme");
  document.documentElement.dataset.theme =
    savedTheme === "light" ? "light" : "dark";
} catch {
  document.documentElement.dataset.theme = "dark";
}