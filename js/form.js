import {read, save, remove} from "./storage.js";
import {delay} from "./api.js";
export function initForm() {
  const form=document.querySelector("#contact-form");
  const message=form.elements.message, phone=form.elements.phone;
  const errors=document.querySelector("#form-errors"), result=document.querySelector("#form-result");
  const fields=[...form.querySelectorAll("input, select, textarea")];
  fields.forEach(field => {
    const hint=document.createElement("small");
    hint.id="error-"+field.name;
    hint.className="field-error";
    field.setAttribute("aria-describedby", hint.id);
    field.parentElement.appendChild(hint);
  });
  function fieldError(name, text) {
    const field=form.elements[name];
    field.setAttribute("aria-invalid", String(Boolean(text)));
    document.getElementById("error-"+name).textContent=text;
  }
  fields.forEach(field => field.addEventListener("input", () => fieldError(field.name, "")));
  message.value=read("portfolio-draft", "", true);
  function count() {document.querySelector("#length").textContent=message.value.length+" / 500";}
  count();
  form.addEventListener("input", () => {count(); save("portfolio-draft", message.value, true);});
  phone.addEventListener("input", () => {
    let digits=phone.value.replace(/\D/g, "");
    if (digits.startsWith("996")) digits=digits.slice(3);
    digits=digits.slice(0,9);
    phone.value=digits ? "+996 ("+digits.slice(0,3)+(digits.length>3 ? ") "+digits.slice(3,6) : "")+(digits.length>6 ? "-"+digits.slice(6) : "") : "";
  });
  form.addEventListener("change", () => {errors.textContent="";});
  form.addEventListener("focus", () => {result.textContent="";}, true);
  phone.addEventListener("blur", () => { if (phone.value && !/^\+996 \(\d{3}\) \d{3}-\d{3}$/.test(phone.value)) errors.textContent="Проверьте телефон."; });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const data=new FormData(form);
    fields.forEach(field => fieldError(field.name, ""));
    const problems=[];
    if (!/^[A-Za-zА-Яа-яЁё\s-]{2,50}$/.test(data.get("name").trim())) problems.push("Проверьте имя.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get("email"))) problems.push("Проверьте email.");
    if (!/^\+996 \(\d{3}\) \d{3}-\d{3}$/.test(phone.value)) problems.push("Введите телефон +996 и 9 цифр.");
    if (!data.get("service")) problems.push("Выберите услугу.");
    if (message.value.trim().length<10) problems.push("Сообщение должно содержать от 10 символов.");
    if (!data.get("consent")) problems.push("Нужно согласие.");
    if (!/^[A-Za-zА-Яа-яЁё\s-]{2,50}$/.test(data.get("name").trim())) fieldError("name", "Введите имя от 2 до 50 букв.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get("email"))) fieldError("email", "Введите корректный email.");
    if (!/^\+996 \(\d{3}\) \d{3}-\d{3}$/.test(phone.value)) fieldError("phone", "Введите 9 цифр после +996.");
    if (!data.get("service")) fieldError("service", "Выберите услугу.");
    if (message.value.trim().length<10) fieldError("message", "Минимум 10 символов.");
    if (!data.get("consent")) fieldError("consent", "Подтвердите согласие.");
    errors.textContent=problems.join(" ");
    if (problems.length) return;
    const button=form.querySelector("button");
    button.disabled=true;
    try {
      result.textContent="Обработка…";
      await delay(600);
      result.textContent="Сообщение принято (учебная имитация).";
      form.reset(); remove("portfolio-draft", true); count();
    } catch {result.textContent="Ошибка обработки.";}
    finally {button.disabled=false;}
  });
}
