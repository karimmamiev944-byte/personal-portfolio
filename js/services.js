import {card, element} from "./dom.js";
export function renderSkills(skills) {
  const list = document.querySelector("#skills-list");
  list.replaceChildren();
  skills.forEach(s => {
    const node = card(s.icon + " " + s.name, s.description);
    node.append(element("span", s.level, "tag"));
    list.appendChild(node);
  });
}
export function renderServices(services) {
  const list = document.querySelector("#services-list");
  const select = document.querySelector('[name="service"]');
  list.replaceChildren();
  services.forEach(s => {
    const node = card(s.icon + " " + s.name, s.description);
    const button = element("button", "Заказать");
    button.onclick = () => {
      select.value = s.name;
      select.dispatchEvent(new Event("change"));
      document.querySelector("#contact").scrollIntoView();
    };
    node.append(element("p", "От " + s.price + " сом"), button);
    list.appendChild(node);
    const option = element("option", s.name);
    option.value = s.name;
    select.appendChild(option);
  });
}
