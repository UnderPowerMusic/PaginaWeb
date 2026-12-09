// UNDER POWER MUSIC — JavaScript compartido
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle") || document.querySelector(".menu-toggle");
  const navLinks = document.getElementById("navLinks") || document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 680) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    navLinks.querySelectorAll("a[data-page]").forEach((link) => {
      if ((link.dataset.page || "").toLowerCase() + ".html" === currentFile.toLowerCase()) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  const yearElement = document.getElementById("year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  const params = new URLSearchParams(window.location.search);
  const service = params.get("servicio");
  const serviceSelect = document.getElementById("servicio");
  if (service && serviceSelect) {
    const option = Array.from(serviceSelect.options).find(
      (item) => item.value === service || item.text.trim() === service
    );
    if (option) serviceSelect.value = option.value || option.text;
  }

  const quoteForm = document.getElementById("quoteForm");
  if (quoteForm) {
    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const getValue = (id) => document.getElementById(id)?.value?.trim() || "";
      const message = [
        "Hola, Under Power Music. Quiero cotizar un evento.",
        "",
        `Nombre: ${getValue("nombre")}`,
        `Tipo de evento: ${getValue("tipoEvento")}`,
        `Fecha: ${getValue("fecha") || "Por definir"}`,
        `Servicio de interés: ${getValue("servicio")}`,
        `Detalles: ${getValue("detalle") || "Sin detalles adicionales"}`
      ].join("\n");
      const url = `https://wa.me/50258532805?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
});

/* =========================================
   FACEBOOK VIDEOS - UNDER POWER MUSIC
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const iframe = document.getElementById("homeFacebookVideo");

  if (!iframe) return;

  /* VIDEOS DE FACEBOOK */

  const facebookLinks = [
    "https://www.facebook.com/share/r/1CH6MwtiiJ/",
    "https://www.facebook.com/share/r/1R1S5sGwTg/",
    "https://www.facebook.com/share/v/16SPuw26sAS/",
    "https://www.facebook.com/share/r/1JVaMJ6AXp/",
    "https://www.facebook.com/share/v/1cRQGuFWYj/"
  ];

  let currentVideo = -1;

  /* VIDEO ALEATORIO */

  function getNextVideo() {

    if (facebookLinks.length <= 1) return 0;

    let next;

    do {
      next = Math.floor(Math.random() * facebookLinks.length);
    } while (next === currentVideo);

    return next;
  }

  /* CARGAR VIDEO */

  function loadFacebookVideo() {

    currentVideo = getNextVideo();

    const facebookUrl = facebookLinks[currentVideo];

    const embedUrl =
      "https://www.facebook.com/plugins/video.php?href=" +
      encodeURIComponent(facebookUrl) +
      "&show_text=false&autoplay=false&width=500";

    iframe.src = embedUrl;
  }

  /* PRIMER VIDEO */

  loadFacebookVideo();

  /* CAMBIO AUTOMATICO CADA 45 SEGUNDOS */

  setInterval(() => {
    loadFacebookVideo();
  }, 45000);

});

