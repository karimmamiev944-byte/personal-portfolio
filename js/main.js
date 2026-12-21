import {loadData} from "./api.js";
import {initNavigation} from "./navigation.js";
import {initTheme} from "./theme.js";
import {renderSkills, renderServices} from "./services.js";
import {initProjects} from "./projects.js";
import {initSlider} from "./slider.js";
import {renderFaq} from "./faq.js";
import {initForm} from "./form.js";
import {element} from "./dom.js";
initNavigation();
initTheme();
initForm();
async function loadSection(name, selector, render) {
  const area=document.querySelector(selector);
  area.replaceChildren(element("p","Загрузка…"));
  try {
    const data=await loadData(name);
    if (!data.length) {
      area.replaceChildren(element("p","Пока нет данных."));
      return;
    }
    area.replaceChildren();
    render(data);
  } catch (error) {
    const retry=element("button","Повторить загрузку");
    retry.onclick=() => loadSection(name, selector, render);
    area.replaceChildren(element("p","Ошибка загрузки данных."),retry);
    console.error(error);
  }
}
loadSection("skills", "#skills-list", renderSkills);
loadSection("services", "#services-list", renderServices);
loadSection("projects", "#project-list", initProjects);
loadSection("reviews", "#review-box", initSlider);
loadSection("faq", "#faq-list", renderFaq);
