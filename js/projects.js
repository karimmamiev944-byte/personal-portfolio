import {element, card} from "./dom.js";
import {read, save, remove} from "./storage.js";
export function initProjects(projects) {
  const $ = id => document.getElementById(id);
  const search = $("search"), category = $("category"), tech = $("tech"), sort = $("sort"), fav = $("favorites");
  let favorites = read("portfolio-favorites", []);
  let limit = 6, timer;
  const settings = read("portfolio-filters", {});
  function cover(project) {
    const image = document.createElement("img");
    image.src = new URL("../assets/" + project.category + ".svg", import.meta.url).href;
    image.alt = "Иллюстрация категории проекта";
    image.className = "project-image";
    return image;
  }
  category.value = settings.category || "all";
  tech.value = settings.tech || "all";
  sort.value = read("portfolio-sort", "default");
  fav.checked = Boolean(settings.favorites);
  function showDetails(p) {
    const content = $("dialog-content");
    content.replaceChildren(element("h2", p.title), element("p", p.description),
      cover(p), element("p", p.technologies.join(" · ") + " | " + p.year));
    $("project-dialog").showModal();
  }
  function render() {
    const query = search.value.trim().toLowerCase();
    let found = projects.filter(p =>
      (category.value === "all" || p.category === category.value) &&
      (tech.value === "all" || p.technologies.includes(tech.value)) &&
      (!fav.checked || favorites.includes(p.id)) &&
      [p.title, p.description, ...p.technologies].join(" ").toLowerCase().includes(query)
    );
    if (sort.value === "az") found.sort((a,b) => a.title.localeCompare(b.title));
    if (sort.value === "za") found.sort((a,b) => b.title.localeCompare(a.title));
    if (sort.value === "rating") found.sort((a,b) => b.rating-a.rating);
    if (sort.value === "year") found.sort((a,b) => b.year-a.year);
    const visible = found.slice(0, limit);
    $("counts").textContent = "Всего: " + projects.length + " · Найдено: " + found.length + " · Показано: " + visible.length;
    const list = $("project-list");
    list.replaceChildren();
    if (!found.length) {
      const empty = element("div", "", "card");
      const reset = element("button", "Сбросить фильтры");
      reset.onclick = () => $("reset").click();
      empty.append(element("p", "Ничего не найдено. Измените поиск или сбросьте фильтры."), reset);
      list.append(empty);
    }
    visible.forEach(p => {
      const node = card(p.title, p.description);
      node.prepend(cover(p));
      node.dataset.category = p.category;
      node.append(element("span", p.technologies.join(" · "), "tag"));
      const actions = element("div", "", "actions");
      const details = element("button", "Подробнее");
      details.onclick = () => showDetails(p);
      const heart = element("button", favorites.includes(p.id) ? "♥ Убрать" : "♡ В избранное");
      heart.onclick = () => {
        favorites = favorites.includes(p.id) ? favorites.filter(id => id !== p.id) : [...favorites, p.id];
        if (favorites.length) save("portfolio-favorites", favorites); else remove("portfolio-favorites");
        render();
      };
      actions.append(details, heart);
      node.append(actions);
      list.appendChild(node);
    });
    $("more").hidden = visible.length >= found.length;
    save("portfolio-filters", {category:category.value,tech:tech.value,favorites:fav.checked});
    save("portfolio-sort", sort.value);
  }
  [category,tech,sort,fav].forEach(input => input.onchange = () => {limit=6; render();});
  search.oninput = () => { clearTimeout(timer); timer=setTimeout(() => {limit=6; render();}, 250); };
  $("more").onclick = () => {limit+=3; render();};
  $("reset").onclick = () => { search.value=""; category.value=tech.value="all"; sort.value="default"; fav.checked=false; limit=6; render(); };
  const dialog = $("project-dialog");
  $("close-dialog").onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  render();
}
