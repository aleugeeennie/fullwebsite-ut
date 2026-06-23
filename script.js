// UltraTechos full website interactions
const CONTACT_WHATSAPP = "50600000000"; // Reemplazar por el WhatsApp oficial con código de país, sin + ni espacios.
const CONTACT_EMAIL = "jpmafla@ultratechos.com";

const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navPanel = document.querySelector("[data-nav-panel]");

function setHeaderState() {
  if (!header) return;
  const isSolid = header.classList.contains("is-solid");
  header.classList.toggle("is-scrolled", window.scrollY > 24 || isSolid);
}
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

if (navToggle && navPanel) {
  navToggle.addEventListener("click", () => {
    const isOpen = navPanel.classList.toggle("is-open");
    navToggle.classList.toggle("is-active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("nav-open", isOpen);
  });

  navPanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navPanel.classList.remove("is-open");
      navToggle.classList.remove("is-active");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const tabs = document.querySelectorAll("[data-tab]");
const panels = document.querySelectorAll("[data-panel]");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
    panels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.panel === target));
  });
});

const selectedSolutions = new Set();
document.querySelectorAll(".selectable-card").forEach((card) => {
  const button = card.querySelector(".select-btn");
  if (!button) return;

  button.addEventListener("click", () => {
    const name = card.dataset.selectable || card.querySelector("h3")?.textContent?.trim() || "Solución UltraTechos";
    const isSelected = card.classList.toggle("is-selected");
    button.classList.toggle("is-selected", isSelected);

    if (isSelected) {
      selectedSolutions.add(name);
      button.textContent = "✓ Agregado";
    } else {
      selectedSolutions.delete(name);
      button.textContent = button.dataset.originalText || "Agregar";
    }

    if (!button.dataset.originalText && !isSelected) {
      button.dataset.originalText = button.textContent;
    }
  });

  button.dataset.originalText = button.textContent;
});

function getFormValue(form, name) {
  return form.querySelector(`[name="${name}"]`)?.value?.trim() || "";
}

function buildMessage(form) {
  const nombre = getFormValue(form, "nombre");
  const correo = getFormValue(form, "correo");
  const telefono = getFormValue(form, "telefono");
  const planos = getFormValue(form, "planos");
  const presupuesto = getFormValue(form, "presupuesto");
  const categoria = getFormValue(form, "categoria");
  const fecha = getFormValue(form, "fecha");
  const mensaje = getFormValue(form, "mensaje");
  const productos = Array.from(selectedSolutions);

  return `Hola, quiero solicitar asesoría para un proyecto con UltraTechos.

Nombre: ${nombre}
Correo: ${correo}
Teléfono / WhatsApp: ${telefono}
${planos ? `Planos o medidas: ${planos}\n` : ""}${presupuesto ? `Presupuesto estimado: ${presupuesto}\n` : ""}${fecha ? `Fecha del proyecto: ${fecha}\n` : ""}${categoria ? `Solución de interés: ${categoria}\n` : ""}${productos.length ? `Soluciones seleccionadas:\n* ${productos.join("\n* ")}\n` : ""}${mensaje ? `Mensaje:\n${mensaje}\n` : ""}
Gracias.`;
}

document.querySelectorAll("[data-lead-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const message = buildMessage(form);
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${CONTACT_WHATSAPP}?text=${encodedMessage}`;
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Solicitud UltraTechos")}&body=${encodedMessage}`;

    window.open(CONTACT_WHATSAPP ? whatsappUrl : mailtoUrl, "_blank", "noopener,noreferrer");
    window.setTimeout(() => {
      window.location.href = "gracias.html";
    }, 650);
  });
});

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
const canUseCursor = window.matchMedia("(min-width: 980px) and (pointer: fine)").matches;

if (cursorDot && cursorRing && canUseCursor) {
  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  }, { passive: true });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.querySelectorAll("a, button, summary, .value-card, .solution-card, .product-detail, .blog-card, .gallery-item, input, textarea, select").forEach((item) => {
    item.addEventListener("mouseenter", () => cursorRing.classList.add("is-hover"));
    item.addEventListener("mouseleave", () => cursorRing.classList.remove("is-hover"));
  });
}
