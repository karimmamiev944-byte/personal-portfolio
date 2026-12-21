import {element} from "./dom.js";
export function initSlider(reviews) {
  if (!reviews.length) return;
  let index=0, timer, paused=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const box=document.querySelector("#review-box");
  const section=document.querySelector("#reviews");
  const dots=element("div", "", "actions");
  section.appendChild(dots);
  function render() {
    const review=reviews[index];
    const portrait=document.createElement("img");
    portrait.src=new URL("../assets/" + review.image, import.meta.url).href;
    portrait.alt="Портрет персонажа " + review.author;
    portrait.className="review-portrait";
    box.replaceChildren(portrait, element("h3", review.author), element("p", review.text),
      element("p", "★".repeat(review.rating), "review-stars"), element("small", "Персонаж «Человека-бензопилы» · вымышленный отзыв"));
    document.querySelector("#review-count").textContent=(index+1)+" / "+reviews.length;
    dots.replaceChildren();
    reviews.forEach((r,i) => {
      const button=element("button", i===index ? "●" : "○");
      button.setAttribute("aria-label", "Отзыв "+(i+1));
      button.onclick=() => {index=i; render();};
      dots.appendChild(button);
    });
  }
  function move(step) {index=(index+step+reviews.length)%reviews.length; render();}
  function start() {clearInterval(timer); if (!paused) timer=setInterval(() => move(1), 5000);}
  function stop() {clearInterval(timer);}
  document.querySelector("#prev").onclick=() => move(-1);
  document.querySelector("#next").onclick=() => move(1);
  const pause=document.querySelector("#pause-reviews");
  function updatePause() {pause.textContent=paused ? "Продолжить" : "Пауза";}
  pause.onclick=() => {paused=!paused; if (paused) stop(); else start(); updatePause();};
  updatePause();
  section.addEventListener("mouseenter", stop);
  section.addEventListener("mouseleave", start);
  section.addEventListener("focusin", stop);
  section.addEventListener("focusout", e => {if (!section.contains(e.relatedTarget)) start();});
  render(); start();
}
