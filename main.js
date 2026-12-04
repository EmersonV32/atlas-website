"use strict";
const header = document.querySelector("[data-header]");
const artworkImage = document.getElementById("featured-artwork");
const artworkDescription = document.getElementById("artwork-description");
const artworks = {
  mona: { src: "mona-lisa.webp", alt: "Mona Lisa", description: "Start with the portrait, then follow a question about its painter, its setting, or the details that catch your eye." },
  wave: { src: "great-wave.webp", alt: "The Great Wave off Kanagawa", description: "Follow the movement of the wave, look for a small detail, or explore how a printed image is made." },
  starry: { src: "media/starry-night.webp", alt: "The Starry Night", description: "Begin with the swirling sky, then explore colour, atmosphere, and the choices behind the scene." },
  liberty: { src: "media/liberty.webp", alt: "Liberty Leading the People", description: "Look at the people, the flag, and the movement of the scene. Which part of the story would you ask about first?" }
};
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
    artworkImage.src = artwork.src;
    artworkImage.alt = artwork.alt;
    artworkDescription.textContent = artwork.description;
    document.querySelectorAll("[data-artwork]").forEach((peer) => {
      const active = peer === button;
      peer.classList.toggle("active", active);
      peer.setAttribute("aria-pressed", String(active));
    });
  });
});
