function setLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-fr], [data-en]").forEach((el) => {
    const value = el.dataset[lang];
    if (value !== undefined) el.textContent = value;
  });
  document.querySelectorAll("[data-fr-placeholder], [data-en-placeholder]").forEach((el) => {
    const value = el.dataset[`${lang}Placeholder`];
    if (value !== undefined) el.placeholder = value;
  });
  document.querySelectorAll("[data-fr-option], [data-en-option]").forEach((el) => {
    const value = el.dataset[`${lang}Option`];
    if (value !== undefined) el.textContent = value;
  });
  document.querySelectorAll(".lang-button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });
  try { localStorage.setItem("aigle-language", lang); } catch (error) {}
}
document.addEventListener("DOMContentLoaded", () => {
  let preferred = "en";
  try { preferred = localStorage.getItem("aigle-language") || "en"; } catch (error) {}
  setLang(preferred);
});
