import {element} from "./dom.js";
export function renderFaq(items) {
  const list=document.querySelector("#faq-list");
  list.replaceChildren();
  items.forEach(item => {
    const details=element("details");
    details.append(element("summary", item.q), element("p", item.a));
    details.addEventListener("toggle", () => {
      if (details.open) list.querySelectorAll("details").forEach(other => {if (other!==details) other.open=false;});
    });
    list.appendChild(details);
  });
}
