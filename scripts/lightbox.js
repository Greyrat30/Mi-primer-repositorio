// ===== LIGHTBOX para ampliar imágenes =====

// Selecciona todos los enlaces con clase "lightbox-trigger"
document.querySelectorAll(".lightbox-trigger").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const href = link.getAttribute("href");
    const title = link.getAttribute("data-title") || "";

    // Muestra el lightbox
    const lightbox = document.getElementById("lightbox");
    const lbImg = document.getElementById("lb-img");
    const lbCaption = document.getElementById("lb-caption");

    lbImg.src = href;
    lbImg.alt = title;
    lbCaption.textContent = title;

    lightbox.style.display = "flex";
    lightbox.setAttribute("aria-hidden", "false");
  });
});

// Cierra el lightbox al presionar el botón ✕
document.getElementById("lb-close").addEventListener("click", () => {
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");

  lightbox.style.display = "none";
  lightbox.setAttribute("aria-hidden", "true");
  lbImg.src = "";
});
