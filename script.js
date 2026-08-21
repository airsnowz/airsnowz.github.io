"use strict";

const body = document.body;
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const languageSwitch = document.querySelector(".language-switch");
const languageLabels = document.querySelectorAll("[data-lang-label]");
const translationNodes = document.querySelectorAll("[data-tr][data-en]");
const navLinks = document.querySelectorAll(".site-nav a");
const sections = document.querySelectorAll("main section[id]");
const projectModal = document.querySelector("#project-modal");
const projectModalTitle = document.querySelector("#project-modal-title");
const projectModalKicker = document.querySelector("#project-modal-kicker");
const projectModalDescription = document.querySelector("#project-modal-description");
const projectModalList = document.querySelector("#project-modal-list");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");

let currentLanguage = localStorage.getItem("airsnowz-language") === "en" ? "en" : "tr";

const projectContent = {
  register: {
    tr: {
      kicker: "Discord.js • Otomasyon",
      title: "Kayıt Botu",
      description:
        "Yeni üyelerin kayıt sürecini hızlandıran, rolleri düzenleyen ve ekip işini kolaylaştıran Discord botu.",
      points: ["Yetkili kontrollü kayıt sistemi", "Otomatik rol yönetimi", "Kayıt geçmişi ve log kanalları"]
    },
    en: {
      kicker: "Discord.js • Automation",
      title: "Registration Bot",
      description:
        "A Discord bot that speeds up member registration, organizes roles, and makes staff workflows easier.",
      points: ["Staff-controlled registration", "Automatic role management", "Registration history and logs"]
    }
  },
  guard: {
    tr: {
      kicker: "Güvenlik • Moderasyon",
      title: "Guard Botu",
      description:
        "Sunucu yapısını izleyen, izinsiz işlemlere müdahale eden ve kritik değişiklikleri kayıt altına alan güvenlik sistemi.",
      points: ["Rol ve kanal koruması", "İzinli kullanıcı sistemi", "Anlık müdahale ve detaylı loglar"]
    },
    en: {
      kicker: "Security • Moderation",
      title: "Guard Bot",
      description:
        "A security system that monitors server structure, blocks unauthorized actions, and records critical changes.",
      points: ["Role and channel protection", "Trusted-user system", "Instant response and detailed logs"]
    }
  },
  stat: {
    tr: {
      kicker: "Veri • Analitik",
      title: "Stat Botu",
      description:
        "Sunucu aktivitesini anlaşılır istatistiklere dönüştüren, kullanıcı ve ekip performansını görünür kılan analiz botu.",
      points: ["Mesaj ve ses istatistikleri", "Günlük ve haftalık sıralamalar", "Kullanıcıya özel rapor kartları"]
    },
    en: {
      kicker: "Data • Analytics",
      title: "Stat Bot",
      description:
        "An analytics bot that turns server activity into clear statistics and makes member and team performance visible.",
      points: ["Message and voice statistics", "Daily and weekly leaderboards", "Personal report cards"]
    }
  }
};

function updateLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  localStorage.setItem("airsnowz-language", language);

  translationNodes.forEach((node) => {
    node.textContent = node.dataset[language];
  });

  languageLabels.forEach((label) => {
    label.classList.toggle("is-active", label.dataset.langLabel === language);
  });

  const nextLanguage = language === "tr" ? "İngilizce" : "Turkish";
  languageSwitch.setAttribute("aria-label", language === "tr" ? `Dili ${nextLanguage} yap` : `Switch language to ${nextLanguage}`);
  menuToggle.setAttribute("aria-label", language === "tr" ? "Menüyü aç" : "Open menu");

  document.title = language === "tr" ? "AIRSNOWZ — Kod & Tasarım" : "AIRSNOWZ — Code & Design";
}

function toggleMenu(forceState) {
  const shouldOpen = typeof forceState === "boolean" ? forceState : !body.classList.contains("menu-open");
  body.classList.toggle("menu-open", shouldOpen);
  menuToggle.setAttribute("aria-expanded", String(shouldOpen));
  menuToggle.setAttribute(
    "aria-label",
    shouldOpen
      ? currentLanguage === "tr"
        ? "Menüyü kapat"
        : "Close menu"
      : currentLanguage === "tr"
        ? "Menüyü aç"
        : "Open menu"
  );
}

function openProject(projectKey) {
  const project = projectContent[projectKey]?.[currentLanguage];
  if (!project || !projectModal) return;

  projectModalKicker.textContent = project.kicker;
  projectModalTitle.textContent = project.title;
  projectModalDescription.textContent = project.description;
  projectModalList.replaceChildren(
    ...project.points.map((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      return item;
    })
  );

  projectModal.showModal();
  body.classList.add("modal-open");
}

function closeDialog(dialog) {
  if (!dialog?.open) return;
  dialog.close();
  if (!document.querySelector("dialog[open]")) body.classList.remove("modal-open");
}

function openDesign(card) {
  const sourceImage = card.querySelector("img");
  const designName = card.dataset.design;

  if (!sourceImage || sourceImage.dataset.missing === "true") return;

  lightboxImage.src = sourceImage.currentSrc || sourceImage.src;
  lightboxImage.alt = sourceImage.alt;
  lightboxTitle.textContent = designName;
  lightbox.showModal();
  body.classList.add("modal-open");
}

function setHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
}

function setActiveNavigation() {
  const offset = window.scrollY + window.innerHeight * 0.34;
  let activeId = "";

  sections.forEach((section) => {
    if (offset >= section.offsetTop) activeId = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
  });
}

function handleMissingImages() {
  document.querySelectorAll(".design-media img").forEach((image) => {
    const markAsMissing = () => {
      image.dataset.missing = "true";
      image.hidden = true;
      image.closest(".design-card")?.setAttribute("aria-label", `${image.alt} — görsel dosyasını assets klasörüne ekle`);
    };

    image.addEventListener("error", markAsMissing, { once: true });
    if (image.complete && image.naturalWidth === 0) markAsMissing();
  });
}

function initializeReveals() {
  const revealNodes = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -45px" }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

languageSwitch.addEventListener("click", () => {
  updateLanguage(currentLanguage === "tr" ? "en" : "tr");
});

menuToggle.addEventListener("click", () => toggleMenu());

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) toggleMenu(false);
});

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => openProject(button.dataset.project));
});

document.querySelectorAll(".design-card").forEach((card) => {
  card.addEventListener("click", () => openDesign(card));
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelector(".modal-close")?.addEventListener("click", () => closeDialog(dialog));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });
  dialog.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]")) body.classList.remove("modal-open");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  toggleMenu(false);
  document.querySelectorAll("dialog[open]").forEach((dialog) => closeDialog(dialog));
});

window.addEventListener(
  "scroll",
  () => {
    setHeaderState();
    setActiveNavigation();
  },
  { passive: true }
);

window.addEventListener("resize", () => {
  if (window.innerWidth > 800) toggleMenu(false);
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
updateLanguage(currentLanguage);
handleMissingImages();
initializeReveals();
setHeaderState();
setActiveNavigation();
