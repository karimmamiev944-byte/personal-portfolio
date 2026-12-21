import {read, save, remove} from "./storage.js";
export function initTheme() {
  const button = document.querySelector("#theme");
  function apply(dark) {
    document.body.classList.toggle("dark", dark);
    button.textContent = dark ? "☀" : "☾";
    button.setAttribute("aria-label", dark ? "Светлая тема" : "Тёмная тема");
  }
  apply(read("portfolio-theme", false));
  button.onclick = () => {
    const dark = !document.body.classList.contains("dark");
    apply(dark);
    if (dark) save("portfolio-theme", true); else remove("portfolio-theme");
  };
}
