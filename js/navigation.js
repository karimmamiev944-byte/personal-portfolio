export function initNavigation() {
  const menu = document.querySelector("#menu");
  const nav = document.querySelector("#nav");
  function close() { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", close));
  const links=[...nav.querySelectorAll("a")];
  const sections=links.map(link => document.querySelector(link.getAttribute("href")));
  function updateCurrent() {
    let active=-1;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= 110) active=i;
    });
    links.forEach((link, i) => {
      if (i === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateCurrent, {passive:true});
  updateCurrent();
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}
