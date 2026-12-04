"use strict";
const dictionaries = window.ATLAS_TRANSLATIONS;
const languageNames = { en: "English", fr: "Français", es: "Español", it: "Italiano", zh: "中文", ar: "العربية" };
let currentLanguage = "en";
let currentArtwork = "mona";
const textRecords = [];
const attributeRecords = [];
// Keep the original text nodes so switching languages preserves links, line
// breaks and semantic markup. Dynamic artwork content is rendered separately.
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.parentElement.closest("script, style, option, [data-language], #artwork-description")) continue;
  const key = node.nodeValue.trim();
  if (Object.hasOwn(dictionaries.en, key)) textRecords.push({ node, original: node.nodeValue, key });
}
document.querySelectorAll("[alt], [aria-label], meta[name='description'], meta[property='og:title'], meta[property='og:description']").forEach((element) => {
  if (element.id === "featured-artwork") return;
  for (const attribute of ["alt", "aria-label", "content"]) {
    const key = element.getAttribute(attribute);
    if (key && Object.hasOwn(dictionaries.en, key)) attributeRecords.push({ element, attribute, key });
  }
});
const originalTitle = document.title;
function translate(key) { return dictionaries[currentLanguage][key] ?? key; }
function setLanguage(language) {
  if (!Object.hasOwn(dictionaries, language)) return;
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  for (const { node, original, key } of textRecords) node.nodeValue = original.replace(key, translate(key));
  for (const { element, attribute, key } of attributeRecords) element.setAttribute(attribute, translate(key));
  document.title = translate(originalTitle);
  document.getElementById("language-select").value = language;
  document.querySelectorAll("[data-language]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
  renderArtwork();
  const url = new URL(window.location.href);
  if (language === "en") url.searchParams.delete("lang");
  else url.searchParams.set("lang", language);
  history.replaceState(null, "", url);
}
const header = document.querySelector("[data-header]");
const artworkImage = document.getElementById("featured-artwork");
const artworkDescription = document.getElementById("artwork-description");
const artworks = {
  mona: { src: "mona-lisa.webp", alt: "Mona Lisa", description: "Start with the portrait, then follow a question about its painter, its setting, or the details that catch your eye." },
  wave: { src: "great-wave.webp", alt: "The Great Wave off Kanagawa", description: "Follow the movement of the wave, look for a small detail, or explore how a printed image is made." },
  starry: { src: "media/starry-night.webp", alt: "The Starry Night", description: "Begin with the swirling sky, then explore colour, atmosphere, and the choices behind the scene." },
  liberty: { src: "media/liberty.webp", alt: "Liberty Leading the People", description: "Look at the people, the flag, and the movement of the scene. Which part of the story would you ask about first?" }
};
function renderArtwork() {
  const artwork = artworks[currentArtwork];
  artworkImage.src = artwork.src;
  artworkImage.alt = translate(artwork.alt);
  artworkDescription.textContent = translate(artwork.description);
}
function updateHeader() { header.classList.toggle("scrolled", window.scrollY > 40); }
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } });
  }, { threshold: 0.08 });
  document.documentElement.classList.add("js");
  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}
document.querySelectorAll("[data-artwork]").forEach((button) => {
  button.addEventListener("click", () => {
    const artwork = artworks[button.dataset.artwork];
    if (!artwork) return;
    currentArtwork = button.dataset.artwork;
    renderArtwork();
    document.querySelectorAll("[data-artwork]").forEach((peer) => {
      const active = peer === button;
      peer.classList.toggle("active", active);
      peer.setAttribute("aria-pressed", String(active));
    });
  });
});
document.getElementById("language-select").addEventListener("change", (event) => setLanguage(event.target.value));
document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.language)));
const requestedLanguage = new URL(window.location.href).searchParams.get("lang") || "en";
setLanguage(Object.hasOwn(dictionaries, requestedLanguage) ? requestedLanguage : "en");
