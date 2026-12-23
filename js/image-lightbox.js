document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.querySelector("[data-image-lightbox]");
  const lightboxImage = lightbox?.querySelector("img");
  const closeButton = lightbox?.querySelector("[data-lightbox-close]");

  if (!lightbox || !lightboxImage || !closeButton) return;

  document.querySelectorAll(".project-gallery a").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const thumbnail = link.querySelector("img");
      if (!thumbnail) return;

      lightboxImage.src = link.href;
      lightboxImage.alt = thumbnail.alt;
      lightbox.showModal();
    });
  });

  closeButton.addEventListener("click", () => lightbox.close());

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener("close", () => {
    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";
  });
});