/* ==========================================================================
   JANNA AUTO — Script principal (JavaScript natif, sans framework)
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   Données du stock de véhicules
   (Modifiez ce tableau pour mettre à jour la collection du showroom)
   -------------------------------------------------------------------------- */
const CARS = [
  {
    id: "classe-s",
    name: "Mercedes-Benz Classe S 580",
    category: "berline",
    categoryLabel: "Berline de luxe",
    year: 2022,
    mileage: "24 500 km",
    fuel: "Essence",
    gearbox: "Automatique",
    engine: "V8 4.0 Biturbo",
    power: "496 ch",
    price: 42500000,
    badge: "Coup de cœur",
    img: "images/car-1.jpg",
    desc:
      "Le navire amiral des berlines. Finition Obsidian Black, sellerie Nappa, " +
      "toit panoramique et suite d'assistance à la conduite. Un salon roulant d'exception.",
    features: [
      "Sièges avant massants et ventilés",
      "Toit ouvrant panoramique",
      "Head-up display AR",
      "Caméra 360° + Park Tronic",
      "Burmester Surround Sound",
      "Garantie moteur 12 mois incluse",
    ],
  },
  {
    id: "m8",
    name: "BMW M8 Gran Coupé",
    category: "berline",
    categoryLabel: "Berline sportive",
    year: 2021,
    mileage: "31 200 km",
    fuel: "Essence",
    gearbox: "Automatique",
    engine: "V8 4.4 Biturbo",
    power: "625 ch",
    price: 31900000,
    badge: null,
    img: "images/car-5.jpg",
    desc:
      "La Gran Coupé la plus radicale du catalogue : 625 ch, transmission M xDrive " +
      "et ligne de coupé quatre portes. Sport pure, confort de grand tourisme.",
    features: [
      "Pack M Carbon Exterior",
      "Freins M Carbone",
      "Échappement M Sport titan",
      "Sièges sport M cuir",
      "Différentiel actif M",
      "Garantie 12 mois incluse",
    ],
  },
  {
    id: "escalade",
    name: "Cadillac Escalade Sport",
    category: "suv",
    categoryLabel: "SUV premium",
    year: 2023,
    mileage: "18 000 km",
    fuel: "Essence",
    gearbox: "Automatique",
    engine: "V8 6.2L",
    power: "426 ch",
    price: 27500000,
    badge: "Nouveau",
    img: "images/car-2.jpg",
    desc:
      "L'icône américaine dans sa version Sport : présence absolue, espace 7 places " +
      "et technologies embarquées. Parfait pour la famille comme pour les grandes occasions.",
    features: [
      "Écrans OLED courbes 38\"",
      "Sièges chauffants / ventilés 1re rangée",
      "Suspension magnétique adaptative",
      "Caméra HD rear",
      "AKG Studio Audio 36 haut-parleurs",
      "Garantie constructeur restante",
    ],
  },
  {
    id: "rdx",
    name: "Acura RDX A-Spec",
    category: "suv",
    categoryLabel: "SUV compact",
    year: 2022,
    mileage: "35 800 km",
    fuel: "Essence",
    gearbox: "Automatique",
    engine: "2.0L Turbo",
    power: "272 ch",
    price: 14800000,
    badge: "Promo",
    img: "images/car-4.jpg",
    desc:
      "Le SUV compact au caractère sportif : pack A-Spec, transmission SH-AWD " +
      "et habitacle soigné. Un excellent rapport qualité/prix en occasion récente.",
    features: [
      "Pack extérieur A-Spec noir",
      "Transmission intégrale SH-AWD",
      "Sièges sport Epsilon",
      "System audio ELS Studio",
      "Cuir + toit ouvrant",
      "Garantie 12 mois incluse",
    ],
  },
  {
    id: "roma",
    name: "Ferrari Roma",
    category: "sportive",
    categoryLabel: "GT sportive",
    year: 2022,
    mileage: "9 800 km",
    fuel: "Essence",
    gearbox: "Automatique DCT",
    engine: "V8 3.9 Biturbo",
    power: "620 ch",
    price: 68000000,
    badge: "Pièce rare",
    img: "images/car-3.jpg",
    desc:
      "La nouvelle dolce vita : 620 ch, design neo-retro et raffinement italien. " +
      "Une GT de collection entre les mains d'un seul propriétaire, historique complet.",
    features: [
      "Peinture Rosso Roma",
      "Freins carbone-céramique",
      "Sièges racing SR7",
      "Pack Assetto Fiorano",
      "Livraison avec housses & valise",
      "Expertise indépendante fournie",
    ],
  },
  {
    id: "sl",
    name: "Mercedes-AMG SL 55",
    category: "sportive",
    categoryLabel: "Roadster",
    year: 2023,
    mileage: "12 400 km",
    fuel: "Essence",
    gearbox: "Automatique",
    engine: "2.0L Turbo EQ Boost",
    power: "429 ch",
    price: 39900000,
    badge: null,
    img: "images/car-6.jpg",
    desc:
      "Le roadster signature AMG : capote rétractible en 15 s, empattement long " +
      "et performances de GT. Le plaisir du vent, toute l'année.",
    features: [
      "Capote VDS rétractible 15 s",
      "Suspension AMG Ride Control",
      "Échappement AMG sport",
      "Sièges AMG performance cuir/Nappa",
      "Pack Night noir",
      "Garantie 12 mois incluse",
    ],
  },
];

/* --------------------------------------------------------------------------
   Utilitaires
   -------------------------------------------------------------------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const formatPrice = (value) =>
  new Intl.NumberFormat("fr-FR").format(value) + " DA";

const CATEGORY_LABELS = {
  tous: "Tous les véhicules",
  berline: "Berline",
  suv: "SUV",
  sportive: "Sportive",
};

/* Icônes SVG réutilisables (inventaire) */
const ICONS = {
  year: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
  mileage:
    '<svg viewBox="0 0 24 24"><path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 14 4-4"/><circle cx="12" cy="14" r="1.4"/></svg>',
  gearbox:
    '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="6" cy="18" r="2.4"/><path d="M6 8.4v7.2M18 8.4v4.6a3 3 0 0 1-3 3H8.4M6 6h12"/></svg>',
  fuel: '<svg viewBox="0 0 24 24"><path d="M4 21V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v15"/><path d="M3 21h14M16 9h2.5a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0v-8l-3-3"/><path d="M4 10h12"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m4.5 12.5 5 5 10-11"/></svg>',
};

/* --------------------------------------------------------------------------
   Preloader
   -------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = $("#preloader");
  const hide = () => preloader.classList.add("is-done");
  window.addEventListener("load", () => setTimeout(hide, 350));
  setTimeout(hide, 2600); // filet de sécurité
}

/* --------------------------------------------------------------------------
   Header : état au scroll + menu mobile + scrollspy
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = $("#header");
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const overlay = $("#navOverlay");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const closeNav = () => {
    nav.classList.remove("is-open");
    overlay.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    overlay.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  });

  overlay.addEventListener("click", closeNav);
  $$(".nav-link, .nav-cta", nav).forEach((link) =>
    link.addEventListener("click", closeNav)
  );

  /* Scrollspy : lien actif selon la section visible */
  const sections = ["accueil", "vehicules", "services", "apropos", "temoignages", "contact"];
  const links = new Map(
    sections.map((id) => [id, $(`.nav-link[href="#${id}"]`)])
  );

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => link && link.classList.remove("is-active"));
          const link = links.get(entry.target.id);
          if (link) link.classList.add("is-active");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((id) => {
    const section = document.getElementById(id);
    if (section) spy.observe(section);
  });
}

/* --------------------------------------------------------------------------
   Animations d'apparition (reveal)
   -------------------------------------------------------------------------- */
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  $$(".reveal").forEach((el) => observer.observe(el));
  return observer;
}

/* --------------------------------------------------------------------------
   Compteurs animés (statistiques du hero)
   -------------------------------------------------------------------------- */
function initCounters() {
  const counters = $$("[data-count]");

  const animate = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const duration = 1800;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toLocaleString("fr-FR", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Collection : rendu des cartes + filtres
   -------------------------------------------------------------------------- */
function carCardHTML(car, index) {
  return `
    <article class="car-card" data-category="${car.category}" style="animation-delay:${index * 70}ms">
      <div class="car-media">
        ${car.badge ? `<span class="car-badge">${car.badge}</span>` : ""}
        <span class="car-year">${car.year}</span>
        <img src="${car.img}" alt="${car.name} — ${car.categoryLabel}" loading="lazy" />
      </div>
      <div class="car-body">
        <p class="car-cat">${car.categoryLabel}</p>
        <h3 class="car-name">${car.name}</h3>
        <div class="car-specs">
          <span class="car-spec">${ICONS.year}${car.year}</span>
          <span class="car-spec">${ICONS.mileage}${car.mileage}</span>
          <span class="car-spec">${ICONS.gearbox}${car.gearbox}</span>
          <span class="car-spec">${ICONS.fuel}${car.fuel}</span>
        </div>
        <div class="car-foot">
          <p class="car-price"><small>Prix showroom</small>${formatPrice(car.price)}</p>
          <div class="car-actions">
            <button class="car-btn" data-details="${car.id}">Détails</button>
            <button class="car-btn car-btn--solid" data-essai="${car.id}">Essai</button>
          </div>
        </div>
      </div>
    </article>`;
}

function initCars() {
  const grid = $("#carsGrid");
  const noscript = $(".noscript-msg");
  if (noscript) noscript.remove();

  const render = (filter = "tous") => {
    const list =
      filter === "tous" ? CARS : CARS.filter((c) => c.category === filter);
    grid.innerHTML = list.map(carCardHTML).join("");
  };

  render();

  /* Filtres */
  $$(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      render(btn.dataset.filter);
    });
  });

  /* Délégation : boutons Détails / Essai */
  grid.addEventListener("click", (event) => {
    const detailsBtn = event.target.closest("[data-details]");
    const essaiBtn = event.target.closest("[data-essai]");

    if (detailsBtn) openModal(detailsBtn.dataset.details);
    if (essaiBtn) bookTestDrive(essaiBtn.dataset.essai);
  });
}

/* --------------------------------------------------------------------------
   Modal fiche véhicule
   -------------------------------------------------------------------------- */
let lastFocused = null;

function openModal(carId) {
  const car = CARS.find((c) => c.id === carId);
  if (!car) return;

  lastFocused = document.activeElement;

  $("#modalImg").src = car.img;
  $("#modalImg").alt = `${car.name} — ${car.categoryLabel}`;

  const badge = $("#modalBadge");
  badge.hidden = !car.badge;
  badge.textContent = car.badge || "";

  $("#modalCat").textContent = car.categoryLabel;
  $("#modalTitle").textContent = car.name;
  $("#modalPrice").innerHTML =
    `${formatPrice(car.price)} <small>TTC · garantie incluse</small>`;
  $("#modalDesc").textContent = car.desc;

  $("#modalSpecs").innerHTML = [
    ["Année", car.year],
    ["Kilométrage", car.mileage],
    ["Motorisation", `${car.engine} · ${car.power}`],
    ["Boîte", car.gearbox],
    ["Énergie", car.fuel],
    ["Catégorie", car.categoryLabel],
  ]
    .map(([label, value]) => `<div class="modal-spec"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");

  $("#modalFeatures").innerHTML = car.features
    .map((f) => `<li>${ICONS.check}${f}</li>`)
    .join("");

  $("#modalEssai").onclick = () => {
    closeModal();
    bookTestDrive(car.id);
  };

  const modal = $("#carModal");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  $(".modal-close").focus();
}

function closeModal() {
  const modal = $("#carModal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  if (lastFocused) lastFocused.focus();
}

function initModal() {
  $("#carModal").addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && $("#carModal").classList.contains("is-open")) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   Réservation d'essai : pré-remplit le formulaire de contact
   -------------------------------------------------------------------------- */
function bookTestDrive(carId) {
  const car = CARS.find((c) => c.id === carId);
  const subject = $("#fSubject");
  const message = $("#fMessage");

  /* Si le formulaire était en état « envoyé », on le réaffiche */
  $("#contactForm").hidden = false;
  $("#formSuccess").hidden = true;

  subject.value = "essai";
  message.value = car
    ? `Bonjour, je souhaite réserver un essai du ${car.name} (${car.year}).`
    : "Bonjour, je souhaite réserver un essai routier.";

  $("#contact").scrollIntoView({ behavior: "smooth" });

  /* Petit clap visuel sur le formulaire */
  const wrap = $(".contact-form-wrap");
  wrap.animate(
    [
      { boxShadow: "0 0 0 0 rgba(201,162,94,0)" },
      { boxShadow: "0 0 0 6px rgba(201,162,94,0.35)" },
      { boxShadow: "0 0 0 0 rgba(201,162,94,0)" },
    ],
    { duration: 1200, iterations: 2 }
  );

  setTimeout(() => $("#fName").focus({ preventScroll: true }), 900);
}

/* --------------------------------------------------------------------------
   Slider de témoignages
   -------------------------------------------------------------------------- */
function initSlider() {
  const track = $("#sliderTrack");
  const slides = $$(".slide", track);
  const dotsWrap = $("#sliderDots");
  let current = 0;
  let timer = null;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", `Témoignage ${i + 1}`);
    dot.addEventListener("click", () => goTo(i, true));
    dotsWrap.appendChild(dot);
  });

  const dots = $$(".slider-dot", dotsWrap);

  function goTo(index, stopAuto = false) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    slides.forEach((slide, i) =>
      slide.classList.toggle("is-active", i === current)
    );
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === current));
    if (stopAuto) restart();
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 6000);
  }

  $("#sliderPrev").addEventListener("click", () => goTo(current - 1, true));
  $("#sliderNext").addEventListener("click", () => goTo(current + 1, true));

  const slider = $("#slider");
  slider.addEventListener("mouseenter", () => clearInterval(timer));
  slider.addEventListener("mouseleave", restart);

  /* Gestes tactiles (swipe) */
  let startX = 0;
  slider.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
  slider.addEventListener("touchend", (e) => {
    const delta = e.changedTouches[0].clientX - startX;
    if (Math.abs(delta) > 48) goTo(current + (delta < 0 ? 1 : -1), true);
  }, { passive: true });

  goTo(0);
  restart();
}

/* --------------------------------------------------------------------------
   Formulaire de contact : validation + envoi simulé
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = $("#contactForm");
  const success = $("#formSuccess");

  const validators = {
    fName: (v) => v.trim().length >= 2 || "Veuillez indiquer votre nom.",
    fPhone: (v) =>
      /^(\+?\d[\d\s().-]{7,}\d)$/.test(v.trim()) ||
      "Veuillez indiquer un numéro de téléphone valide.",
    fEmail: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ||
      "Veuillez indiquer une adresse email valide.",
    fMessage: (v) =>
      v.trim().length >= 10 || "Votre message doit contenir au moins 10 caractères.",
  };

  const showError = (field, message) => {
    const wrap = field.closest(".form-field");
    wrap.classList.add("has-error");
    $(`.form-error[data-error-for="${field.id}"]`).textContent = message;
  };

  const clearError = (field) => {
    const wrap = field.closest(".form-field");
    wrap.classList.remove("has-error");
    $(`.form-error[data-error-for="${field.id}"]`).textContent = "";
  };

  Object.keys(validators).forEach((id) => {
    const field = document.getElementById(id);
    field.addEventListener("input", () => clearError(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    let firstInvalid = null;

    Object.entries(validators).forEach(([id, validate]) => {
      const field = document.getElementById(id);
      const result = validate(field.value);
      if (result !== true) {
        showError(field, result);
        valid = false;
        firstInvalid = firstInvalid || field;
      } else {
        clearError(field);
      }
    });

    if (!valid) {
      firstInvalid.focus();
      return;
    }

    /* Envoi simulé — remplacez par votre fetch() vers un backend ou un
       service type Formspree / EmailJS pour un envoi réel. */
    const btn = $("#submitBtn");
    btn.disabled = true;
    btn.textContent = "Envoi en cours…";

    setTimeout(() => {
      form.hidden = true;
      success.hidden = false;
    }, 900);
  });

  $("#successReset").addEventListener("click", () => {
    form.reset();
    const btn = $("#submitBtn");
    btn.disabled = false;
    btn.innerHTML = `Envoyer le message <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`;
    success.hidden = true;
    form.hidden = false;
  });
}

/* --------------------------------------------------------------------------
   Bouton retour en haut
   -------------------------------------------------------------------------- */
function initToTop() {
  const btn = $("#toTop");
  window.addEventListener(
    "scroll",
    () => btn.classList.toggle("is-visible", window.scrollY > 700),
    { passive: true }
  );
  btn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );
}

/* --------------------------------------------------------------------------
   Initialisation
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();

  initPreloader();
  initHeader();
  initReveal();
  initCounters();
  initCars();
  initModal();
  initSlider();
  initContactForm();
  initToTop();
});