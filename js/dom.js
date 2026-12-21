export function element(tag, text = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}
export function card(title, description) {
  const node = element("article", "", "card");
  node.append(element("h3", title), element("p", description));
  return node;
}
