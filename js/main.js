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
async function loadSite() {
  const areas=["#skills-list","#services-list","#project-list","#review-box","#faq-list"];
  areas.forEach(id => document.querySelector(id).replaceChildren(element("p","Загрузка…")));
  try {
    const [skills,services,projects,reviews,faq]=await Promise.all(["skills","services","projects","reviews","faq"].map(loadData));
    renderSkills(skills); renderServices(services); initProjects(projects);
    initSlider(reviews); renderFaq(faq);
  } catch (error) {
    areas.forEach(id => {
      const retry=element("button","Повторить загрузку");
      retry.onclick=loadSite;
      document.querySelector(id).replaceChildren(element("p","Ошибка загрузки данных."),retry);
    });
    console.error(error);
  }
}
loadSite();
