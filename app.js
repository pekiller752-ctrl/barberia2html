/* eslint-env browser */
/* global document, window, localStorage */

const SERVICES = [
  {
    id: "corte-clasico",
    name: "Corte Clasico a Tijera y Maquina",
    category: "cabello",
    tag: "Cabello",
    price: 220,
    duration: "35 min",
    desc: "Asesoria de estilo, lavado refrescante, corte estructurado y acabado con cera mate."
  },
  {
    id: "skin-fade",
    name: "Skin Fade y Contorno",
    category: "cabello",
    tag: "Cabello",
    price: 250,
    duration: "40 min",
    desc: "Degradado gradual limpio, perfilado de patillas y nuca con navaja y balsamo calmante."
  },
  {
    id: "perfilado-barba",
    name: "Ritual de Barba y Toalla Caliente",
    category: "barba",
    tag: "Barba",
    price: 180,
    duration: "30 min",
    desc: "Compresa caliente, espuma densa, delineado a navaja y aceite hidratante."
  },
  {
    id: "afeitado-clasico",
    name: "Afeitado Clasico Completo",
    category: "barba",
    tag: "Barba",
    price: 210,
    duration: "35 min",
    desc: "Afeitado al ras con doble toalla, masaje facial breve y locion post-afeitado."
  },
  {
    id: "combo-casa",
    name: "Corte + Barba Completo",
    category: "paquete",
    tag: "Paquete",
    price: 360,
    duration: "55 min",
    desc: "Servicio completo: corte a eleccion mas ritual de barba con toalla caliente."
  },
  {
    id: "corte-cejas",
    name: "Corte + Perfilado de Cejas",
    category: "paquete",
    tag: "Paquete",
    price: 265,
    duration: "40 min",
    desc: "Corte limpio y limpieza natural de cejas respetando su forma original."
  }
];

const GALLERY_ITEMS = [
  {
    title: "Low Taper y Textura",
    category: "fade",
    label: "Fade y Clasico",
    img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Perfilado con Navaja",
    category: "barba",
    label: "Barba y Navaja",
    img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Crop Clasico Definido",
    category: "fade",
    label: "Fade y Clasico",
    img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Barba Completa y Ritual",
    category: "barba",
    label: "Barba y Navaja",
    img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Acabado Limpio en Cabina",
    category: "fade",
    label: "Fade y Clasico",
    img: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Detalle de Contorno",
    category: "barba",
    label: "Barba y Navaja",
    img: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=800&q=80"
  }
];

const BARBERS = [
  {
    name: "Ricardo Herrera",
    role: "Maestro Barbero",
    bio: "Especialista en cortes clasicos a tijera y transicion de largos.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Daniel Solis",
    role: "Especialista en Fade",
    bio: "Enfocado en degradados limpios, contornos precisos y estilos urbanos.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Mateo Valdes",
    role: "Barba y Navaja",
    bio: "Experto en rituales de toalla caliente, afeitado tradicional y cuidado facial.",
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
  }
];

const TIME_SLOTS = [
  "09:00", "10:00", "11:00", "12:00",
  "13:00", "15:00", "16:00", "17:00",
  "18:00", "19:00"
];

const STORAGE_KEY = "casa_navaja_cita_v1";
const WA_STORAGE_KEY = "casa_navaja_wa_v1";
const DEFAULT_WA = "5215512345678";

function getLocalTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function sanitizePhone(raw) {
  return String(raw || "").replace(/[^0-9]/g, "");
}

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch (err) {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (err) {
    return false;
  }
}

function renderServices(filter) {
  const activeFilter = filter || "todos";
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;

  const list = activeFilter === "todos"
    ? SERVICES
    : SERVICES.filter(function (s) { return s.category === activeFilter; });

  grid.innerHTML = list.map(function (s) {
    return (
      '<article class="service-card">' +
        "<div>" +
          '<div class="service-top">' +
            "<div>" +
              '<span class="service-tag">' + s.tag + "</span>" +
              "<h3>" + s.name + "</h3>" +
            "</div>" +
            '<span class="service-price">$' + s.price + " MXN</span>" +
          "</div>" +
          '<p class="service-desc">' + s.desc + "</p>" +
        "</div>" +
        '<div class="service-footer">' +
          "<span>Duracion: " + s.duration + "</span>" +
          '<button type="button" class="link-book" data-service-id="' + s.id + '">Agendar este</button>' +
        "</div>" +
      "</article>"
    );
  }).join("");

  grid.querySelectorAll(".link-book").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const selectEl = document.getElementById("serviceSelect");
      const targetEl = document.getElementById("reservar-cita");
      const nameEl = document.getElementById("clientName");
      if (selectEl) selectEl.value = btn.dataset.serviceId;
      if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
      if (nameEl) nameEl.focus();
    });
  });
}

function renderGallery(filter) {
  const activeFilter = filter || "todos";
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;

  const list = activeFilter === "todos"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(function (g) { return g.category === activeFilter; });

  grid.innerHTML = list.map(function (item) {
    return (
      '<div class="gallery-item" data-title="' + item.title + '" data-label="' + item.label + '" data-img="' + item.img + '">' +
        '<img src="' + item.img + '" alt="' + item.title + '" loading="lazy" />' +
        '<div class="gallery-caption">' +
          "<span>" + item.label + "</span>" +
          "<strong>" + item.title + "</strong>" +
        "</div>" +
      "</div>"
    );
  }).join("");

  grid.querySelectorAll(".gallery-item").forEach(function (el) {
    el.addEventListener("click", function () {
      const modalImg = document.getElementById("modalImage");
      const modalTitle = document.getElementById("modalTitle");
      const modalCategory = document.getElementById("modalCategory");
      const modal = document.getElementById("galleryModal");

      if (modalImg) {
        modalImg.src = el.dataset.img;
        modalImg.alt = el.dataset.title;
      }
      if (modalTitle) modalTitle.textContent = el.dataset.title;
      if (modalCategory) modalCategory.textContent = el.dataset.label;
      if (modal) modal.classList.add("open");
    });
  });
}

function initCatalogs() {
  const serviceSelect = document.getElementById("serviceSelect");
  if (serviceSelect) {
    serviceSelect.innerHTML = SERVICES.map(function (s) {
      return '<option value="' + s.id + '">' + s.name + " - $" + s.price + " MXN (" + s.duration + ")</option>";
    }).join("");
  }

  const barberSelect = document.getElementById("barberSelect");
  if (barberSelect) {
    barberSelect.innerHTML =
      '<option value="Cualquier barbero disponible">Cualquier barbero disponible</option>' +
      BARBERS.map(function (b) {
        return '<option value="' + b.name + '">' + b.name + " (" + b.role + ")</option>";
      }).join("");
  }

  const barbersGrid = document.getElementById("barbersGrid");
  if (barbersGrid) {
    barbersGrid.innerHTML = BARBERS.map(function (b) {
      return (
        '<article class="barber-card">' +
          '<img src="' + b.img + '" alt="' + b.name + '" loading="lazy" />' +
          '<div class="barber-info">' +
            '<span class="barber-role">' + b.role + "</span>" +
            "<h3>" + b.name + "</h3>" +
            "<p>" + b.bio + "</p>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  const slotsWrap = document.getElementById("slotsWrap");
  const hiddenTime = document.getElementById("bookingTime");
  if (slotsWrap) {
    slotsWrap.innerHTML = TIME_SLOTS.map(function (slot) {
      return '<button type="button" class="slot-btn" data-time="' + slot + '">' + slot + "</button>";
    }).join("");

    slotsWrap.querySelectorAll(".slot-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        slotsWrap.querySelectorAll(".slot-btn").forEach(function (b) {
          b.classList.remove("selected");
        });
        btn.classList.add("selected");
        if (hiddenTime) hiddenTime.value = btn.dataset.time;
      });
    });
  }

  const dateInput = document.getElementById("bookingDate");
  if (dateInput) {
    const today = getLocalTodayISO();
    dateInput.min = today;
    dateInput.value = today;
  }

  const savedWa = sanitizePhone(safeStorageGet(WA_STORAGE_KEY));
  const waInput = document.getElementById("whatsappTarget");
  if (savedWa && savedWa.length >= 10) {
    if (waInput) waInput.value = savedWa;
    updateContactPhoneDisplay(savedWa);
  } else {
    updateContactPhoneDisplay(waInput ? waInput.value : DEFAULT_WA);
  }
}

function updateContactPhoneDisplay(raw) {
  const displayEl = document.getElementById("contactPhoneDisplay");
  if (!displayEl) return;
  const clean = sanitizePhone(raw);
  displayEl.textContent = clean ? "+" + clean : "+" + DEFAULT_WA;
}

function buildWhatsAppUrl(phone, text) {
  const clean = sanitizePhone(phone) || DEFAULT_WA;
  return "https://wa.me/" + clean + "?text=" + encodeURIComponent(text);
}

function formatBookingMessage(booking) {
  const lines = [
    "Hola, quiero confirmar mi reservacion en Casa Navaja:",
    "- Folio: " + booking.code + "",
    "- Cliente: " + booking.name,
    "- Telefono: " + booking.phone,
    "- Servicio: " + booking.serviceName + " ($" + booking.price + " MXN)",
    "- Barbero: " + booking.barber,
    "- Fecha: " + booking.date,
    "- Hora: " + booking.time
  ];
  if (booking.notes) {
    lines.push("- Notas: " + booking.notes);
  }
  return lines.join("\n");
}
function renderTicket(booking) {
  const codeEl = document.getElementById("ticketCode");
  const statusEl = document.getElementById("ticketStatus");
  const listEl = document.getElementById("ticketDetails");
  const waBtn = document.getElementById("whatsappDirectBtn");
  const editBtn = document.getElementById("editBookingBtn");
  const cancelBtn = document.getElementById("cancelBookingBtn");

  if (!codeEl || !statusEl || !listEl || !waBtn || !editBtn || !cancelBtn) return;

  if (!booking || !booking.code) {
    codeEl.textContent = "SIN RESERVA ACTIVA";
    statusEl.textContent = "Pendiente";
    statusEl.classList.remove("cancelled");
    listEl.innerHTML =
      "<li><span>Cliente</span><strong>-</strong></li>" +
      "<li><span>Servicio</span><strong>-</strong></li>" +
      "<li><span>Barbero</span><strong>-</strong></li>" +
      "<li><span>Fecha y hora</span><strong>-</strong></li>" +
      "<li><span>Total estimado</span><strong>-</strong></li>";
    waBtn.href = "#";
    waBtn.setAttribute("aria-disabled", "true");
    waBtn.style.pointerEvents = "none";
    waBtn.style.opacity = "0.5";
    editBtn.disabled = true;
    cancelBtn.disabled = true;
    return;
  }

  const isCancelled = booking.status === "Cancelada";
  codeEl.textContent = booking.code;
  statusEl.textContent = isCancelled ? "Cancelada" : "Confirmada";
  statusEl.classList.toggle("cancelled", isCancelled);

  listEl.innerHTML =
    "<li><span>Cliente</span><strong>" + booking.name + " (" + booking.phone + ")</strong></li>" +
    "<li><span>Servicio</span><strong>" + booking.serviceName + "</strong></li>" +
    "<li><span>Barbero</span><strong>" + booking.barber + "</strong></li>" +
    "<li><span>Fecha y hora</span><strong>" + booking.date + " - " + booking.time + "</strong></li>" +
    "<li><span>Total estimado</span><strong>$" + booking.price + " MXN</strong></li>";

  waBtn.href = buildWhatsAppUrl(booking.whatsappTarget, formatBookingMessage(booking));
  waBtn.setAttribute("aria-disabled", isCancelled ? "true" : "false");
  waBtn.style.pointerEvents = isCancelled ? "none" : "auto";
  waBtn.style.opacity = isCancelled ? "0.5" : "1";
  editBtn.disabled = false;
  cancelBtn.disabled = isCancelled;
}

function showFeedback(el, message, type) {
  if (!el) return;
  el.textContent = message;
  el.className = "feedback-msg show " + (type === "err" ? "err" : "ok");
}

function readSavedBooking() {
  const raw = safeStorageGet(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (err) {
    return null;
  }
}

document.addEventListener("DOMContentLoaded", function () {
  renderServices("todos");
  renderGallery("todos");
  initCatalogs();
  renderTicket(readSavedBooking());

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("open");
    });
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
      });
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  window.addEventListener("scroll", function () {
    let currentId = "inicio";
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 130) {
        currentId = sec.id;
      }
    });
    navLinks.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
    });
  });

  document.querySelectorAll("#serviceFilters .filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("#serviceFilters .filter-btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      renderServices(btn.dataset.filter);
    });
  });

  document.querySelectorAll("#galleryFilters .filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("#galleryFilters .filter-btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      renderGallery(btn.dataset.filter);
    });
  });

  const modal = document.getElementById("galleryModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  if (modal && closeModalBtn) {
    closeModalBtn.addEventListener("click", function () {
      modal.classList.remove("open");
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  const waInput = document.getElementById("whatsappTarget");
  if (waInput) {
    waInput.addEventListener("input", function () {
      updateContactPhoneDisplay(waInput.value);
    });
  }

  const bookingForm = document.getElementById("bookingForm");
  const bookingFeedback = document.getElementById("bookingFeedback");

  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameEl = document.getElementById("clientName");
      const phoneEl = document.getElementById("clientPhone");
      const serviceEl = document.getElementById("serviceSelect");
      const barberEl = document.getElementById("barberSelect");
      const dateEl = document.getElementById("bookingDate");
      const timeEl = document.getElementById("bookingTime");
      const waTargetEl = document.getElementById("whatsappTarget");
      const notesEl = document.getElementById("bookingNotes");

      const name = nameEl ? nameEl.value.trim() : "";
      const phone = phoneEl ? phoneEl.value.trim() : "";
      const cleanPhone = sanitizePhone(phone);
      const serviceId = serviceEl ? serviceEl.value : SERVICES[0].id;
      const barber = barberEl ? barberEl.value : "Cualquier barbero disponible";
      const date = dateEl ? dateEl.value : "";
      const time = timeEl ? timeEl.value : "";
      const whatsappTarget = sanitizePhone(waTargetEl ? waTargetEl.value : "");
      const notes = notesEl ? notesEl.value.trim() : "";

      if (!name || cleanPhone.length < 7 || !date || !time || whatsappTarget.length < 10) {
        showFeedback(
          bookingFeedback,
          "Completa nombre, telefono valido, fecha, horario y numero de WhatsApp con lada (minimo 10 digitos).",
          "err"
        );
        return;
      }

      const service = SERVICES.find(function (s) { return s.id === serviceId; }) || SERVICES[0];
      const existing = readSavedBooking();
      const code = (existing && existing.code) ? existing.code : "CN-" + Math.floor(1000 + Math.random() * 9000);

      const booking = {
        code: code,
        name: name,
        phone: phone,
        serviceId: service.id,
        serviceName: service.name,
        price: service.price,
        barber: barber,
        date: date,
        time: time,
        whatsappTarget: whatsappTarget,
        notes: notes,
        status: "Confirmada"
      };

      safeStorageSet(STORAGE_KEY, JSON.stringify(booking));
      safeStorageSet(WA_STORAGE_KEY, whatsappTarget);
      updateContactPhoneDisplay(whatsappTarget);
      renderTicket(booking);

      const waUrl = buildWhatsAppUrl(whatsappTarget, formatBookingMessage(booking));
      showFeedback(
        bookingFeedback,
        "Cita " + code + " confirmada. Si no se abre WhatsApp automaticamente, usa el boton rojo del comprobante.",
        "ok"
      );

      const opened = window.open(waUrl, "_blank", "noopener,noreferrer");
      if (!opened) {
        window.location.href = waUrl;
      }
    });
  }

  const resetFormBtn = document.getElementById("resetFormBtn");
  if (resetFormBtn && bookingForm) {
    resetFormBtn.addEventListener("click", function () {
      bookingForm.reset();
      const hiddenTime = document.getElementById("bookingTime");
      const dateInput = document.getElementById("bookingDate");
      if (hiddenTime) hiddenTime.value = "";
      document.querySelectorAll(".slot-btn").forEach(function (b) {
        b.classList.remove("selected");
      });
      if (dateInput) {
        const today = getLocalTodayISO();
        dateInput.min = today;
        dateInput.value = today;
      }
      if (bookingFeedback) {
        bookingFeedback.className = "feedback-msg";
        bookingFeedback.textContent = "";
      }
    });
  }

  const editBookingBtn = document.getElementById("editBookingBtn");
  if (editBookingBtn) {
    editBookingBtn.addEventListener("click", function () {
      const current = readSavedBooking();
      if (!current) return;

      const nameEl = document.getElementById("clientName");
      const phoneEl = document.getElementById("clientPhone");
      const serviceEl = document.getElementById("serviceSelect");
      const barberEl = document.getElementById("barberSelect");
      const dateEl = document.getElementById("bookingDate");
      const timeEl = document.getElementById("bookingTime");
      const waTargetEl = document.getElementById("whatsappTarget");
      const notesEl = document.getElementById("bookingNotes");

      if (nameEl) nameEl.value = current.name || "";
      if (phoneEl) phoneEl.value = current.phone || "";
      if (serviceEl && current.serviceId) serviceEl.value = current.serviceId;
      if (barberEl && current.barber) barberEl.value = current.barber;
      if (dateEl && current.date) dateEl.value = current.date;
      if (timeEl) timeEl.value = current.time || "";
      if (waTargetEl && current.whatsappTarget) waTargetEl.value = current.whatsappTarget;
      if (notesEl) notesEl.value = current.notes || "";

      document.querySelectorAll(".slot-btn").forEach(function (btn) {
        btn.classList.toggle("selected", btn.dataset.time === current.time);
      });

      showFeedback(bookingFeedback, "Datos cargados para editar. Guarda y reenvia por WhatsApp.", "ok");
      const targetEl = document.getElementById("reservar-cita");
      if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
    });
  }

  const cancelBookingBtn = document.getElementById("cancelBookingBtn");
  if (cancelBookingBtn) {
    cancelBookingBtn.addEventListener("click", function () {
      const current = readSavedBooking();
      if (!current) return;
      current.status = "Cancelada";
      safeStorageSet(STORAGE_KEY, JSON.stringify(current));
      renderTicket(current);
      showFeedback(bookingFeedback, "La cita " + current.code + " fue marcada como cancelada.", "err");
    });
  }

  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const nameEl = document.getElementById("contactName");
      const topicEl = document.getElementById("contactTopic");
      const msgEl = document.getElementById("contactMessage");
      const waTargetEl = document.getElementById("whatsappTarget");

      const cName = nameEl ? nameEl.value.trim() : "";
      const cTopic = topicEl ? topicEl.value : "Consulta";
      const cMsg = msgEl ? msgEl.value.trim() : "";
      const waTarget = sanitizePhone(waTargetEl ? waTargetEl.value : "") || DEFAULT_WA;

      if (!cName || !cMsg) {
        showFeedback(contactFeedback, "Escribe tu nombre y mensaje antes de enviar.", "err");
        return;
      }

      const text = "Hola Casa Navaja, soy " + cName + ".\nAsunto: " + cTopic + "\nMensaje: " + cMsg;
      const waUrl = buildWhatsAppUrl(waTarget, text);
      showFeedback(contactFeedback, "Consulta lista en WhatsApp.", "ok");
      contactForm.reset();

      const opened = window.open(waUrl, "_blank", "noopener,noreferrer");
      if (!opened) {
        window.location.href = waUrl;
      }
    });
  }
});