"use strict";

const body = document.body;
const root = document.documentElement;
const preloader = document.querySelector("#preloader");
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const languageSwitch = document.querySelector(".language-switch");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = [...document.querySelectorAll("main section[id]")];
const progressBar = document.querySelector(".scroll-progress span");
const backToTop = document.querySelector(".back-to-top");
const projectModal = document.querySelector("#project-modal");
const lightbox = document.querySelector("#lightbox");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const projectContent = {
  register: {
    tr: {
      kicker: "01 / DISCORD.JS",
      title: "Kayıt Botu",
      description: "Sunucuya yeni katılan üyelerin kayıt sürecini hızlandıran, yetkililerin işini kolaylaştıran düzenli bir otomasyon sistemi.",
      points: ["Özelleştirilebilir kayıt komutları", "Rol ve isim yönetimi", "Kayıt geçmişi ve denetim kayıtları"]
    },
    en: {
      kicker: "01 / DISCORD.JS",
      title: "Registration Bot",
      description: "An organized automation system that speeds up onboarding for new members and simplifies moderator workflows.",
      points: ["Customizable registration commands", "Role and nickname management", "Registration history and audit logs"]
    }
  },
  guard: {
    tr: {
      kicker: "02 / GÜVENLİK",
      title: "Guard Botu",
      description: "Sunucu varlıklarını ve topluluğu istenmeyen değişikliklere karşı koruyan, hızlı müdahale odaklı güvenlik altyapısı.",
      points: ["Kanal, rol ve yetki koruması", "Şüpheli işlem algılama", "Otomatik müdahale ve ayrıntılı kayıt"]
    },
    en: {
      kicker: "02 / SECURITY",
      title: "Guard Bot",
      description: "A rapid-response security system that protects server assets and the community against unauthorized changes.",
      points: ["Channel, role, and permission protection", "Suspicious action detection", "Automated response and detailed logs"]
    }
  },
  stat: {
    tr: {
      kicker: "03 / VERİ & ANALİTİK",
      title: "Stat Botu",
      description: "Topluluk etkinliğini anlamlı istatistiklere dönüştüren; ses, mesaj ve üye verilerini düzenli biçimde sunan analiz sistemi.",
      points: ["Mesaj ve ses aktivitesi takibi", "Kişisel ve sunucu sıralamaları", "Okunabilir özetler ve periyodik raporlar"]
    },
    en: {
      kicker: "03 / DATA & ANALYTICS",
      title: "Stat Bot",
      description: "An analytics system that turns community activity into meaningful statistics across voice, message, and member data.",
      points: ["Message and voice activity tracking", "Personal and server leaderboards", "Readable summaries and periodic reports"]
    }
  }
};

let currentLanguage = localStorage.getItem("airsnowz-language") === "en" ? "en" : "tr";
let activeProject = null;

function closeMenu() {
  body.classList.remove("menu-open");
  menuToggle?.setAttribute("aria-expanded", "false");
}

function updateLanguage(language) {
  currentLanguage = language === "en" ? "en" : "tr";
  root.lang = currentLanguage;

  document.querySelectorAll("[data-tr][data-en]").forEach((element) => {
    element.textContent = element.dataset[currentLanguage];
  });

  document.querySelectorAll("[data-aria-tr][data-aria-en]").forEach((element) => {
    const dataKey = currentLanguage === "tr" ? "ariaTr" : "ariaEn";
    element.setAttribute("aria-label", element.dataset[dataKey]);
  });

  document.querySelectorAll("[data-lang-label]").forEach((option) => {
    option.classList.toggle("is-active", option.dataset.langLabel === currentLanguage);
  });

  const isTurkish = currentLanguage === "tr";
  document.title = isTurkish
    ? "AIRSNOWZ — Bot Geliştirici & Tasarımcı"
    : "AIRSNOWZ — Bot Developer & Designer";
  languageSwitch?.setAttribute("aria-label", isTurkish ? "Dili İngilizce yap" : "Switch language to Turkish");
  menuToggle?.setAttribute("aria-label", isTurkish ? "Menüyü aç" : "Open menu");
  document.querySelectorAll(".modal-close").forEach((button) => {
    button.setAttribute("aria-label", isTurkish ? "Kapat" : "Close");
  });

  localStorage.setItem("airsnowz-language", currentLanguage);

  if (activeProject && projectModal?.open) {
    fillProjectModal(activeProject);
  }
}

function fillProjectModal(projectKey) {
  const content = projectContent[projectKey]?.[currentLanguage];
  if (!content) return;

  document.querySelector("#project-modal-kicker").textContent = content.kicker;
  document.querySelector("#project-modal-title").textContent = content.title;
  document.querySelector("#project-modal-description").textContent = content.description;
  document.querySelector("#project-modal-list").innerHTML = content.points
    .map((point) => `<li>${point}</li>`)
    .join("");
}

function openProject(projectKey) {
  if (!projectModal || !projectContent[projectKey]) return;
  activeProject = projectKey;
  fillProjectModal(projectKey);
  projectModal.showModal();
  body.classList.add("modal-open");
}

function openLightbox(card) {
  const sourceImage = card.querySelector("img");
  if (!lightbox || !sourceImage || sourceImage.dataset.missing === "true") return;

  const image = document.querySelector("#lightbox-image");
  const title = card.dataset.design || "AIRSNOWZ";
  image.src = sourceImage.currentSrc || sourceImage.src;
  image.alt = sourceImage.alt;
  document.querySelector("#lightbox-title").textContent = title;
  lightbox.showModal();
  body.classList.add("modal-open");
}

function closeDialog(dialog) {
  if (dialog?.open) dialog.close();
  if (![projectModal, lightbox].some((item) => item?.open)) {
    body.classList.remove("modal-open");
  }
}

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const scrollableHeight = root.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (scrollTop / scrollableHeight) * 100 : 0;

  header?.classList.toggle("is-scrolled", scrollTop > 22);
  backToTop?.classList.toggle("is-visible", scrollTop > window.innerHeight * 0.65);
  if (progressBar) progressBar.style.height = `${Math.min(progress, 100)}%`;

  const marker = scrollTop + window.innerHeight * 0.34;
  let activeId = "home";
  sections.forEach((section) => {
    if (marker >= section.offsetTop) activeId = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
  });
}

function setupRevealAnimations() {
  const revealItems = [...document.querySelectorAll(".reveal")];
  revealItems.forEach((item) => item.classList.add("reveal-ready"));

  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, animationObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      animationObserver.unobserve(entry.target);
    });
  }, { threshold: 0.13, rootMargin: "0px 0px -40px" });

  revealItems.forEach((item) => observer.observe(item));
}

function setupCounters() {
  const counters = [...document.querySelectorAll(".counter[data-target]")];

  const animate = (counter) => {
    const target = Number(counter.dataset.target) || 0;
    if (reducedMotion.matches) {
      counter.textContent = String(target);
      return;
    }

    const start = performance.now();
    const duration = 900;
    const frame = (now) => {
      const amount = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - amount, 3);
      counter.textContent = String(Math.round(target * eased));
      if (amount < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animate);
    return;
  }

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animate(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.65 });

  counters.forEach((counter) => counterObserver.observe(counter));
}

function setupImageFallbacks() {
  document.querySelectorAll(".project-media img, .design-media img").forEach((image) => {
    const markMissing = () => {
      image.dataset.missing = "true";
      image.hidden = true;
      image.closest(".design-card")?.setAttribute("aria-disabled", "true");
    };

    image.addEventListener("error", markMissing, { once: true });
    if (image.complete && image.naturalWidth === 0) markMissing();
  });
}

function setupCursor() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (!dot || !ring) return;

  let pointerX = -100;
  let pointerY = -100;
  let ringX = -100;
  let ringY = -100;

  document.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    dot.style.transform = `translate(${pointerX}px, ${pointerY}px) translate(-50%, -50%)`;
  });

  const renderRing = () => {
    ringX += (pointerX - ringX) * 0.16;
    ringY += (pointerY - ringY) * 0.16;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(renderRing);
  };
  requestAnimationFrame(renderRing);

  document.querySelectorAll("a, button").forEach((element) => {
    element.addEventListener("pointerenter", () => ring.classList.add("is-hovering"));
    element.addEventListener("pointerleave", () => ring.classList.remove("is-hovering"));
  });

  if (reducedMotion.matches) return;
  document.querySelectorAll(".magnetic").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.12;
      element.style.transform = `translate(${x}px, ${y}px)`;
    });
    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });
}

function hidePreloader() {
  if (preloader?.classList.contains("is-hidden")) return;
  preloader?.classList.add("is-hidden");
  body.classList.remove("is-loading");
}

body.classList.add("is-loading");
updateLanguage(currentLanguage);
setupRevealAnimations();
setupCounters();
setupImageFallbacks();
setupCursor();
updateScrollUI();

menuToggle?.addEventListener("click", () => {
  const willOpen = !body.classList.contains("menu-open");
  body.classList.toggle("menu-open", willOpen);
  menuToggle.setAttribute("aria-expanded", String(willOpen));
  menuToggle.setAttribute("aria-label", willOpen
    ? (currentLanguage === "tr" ? "Menüyü kapat" : "Close menu")
    : (currentLanguage === "tr" ? "Menüyü aç" : "Open menu"));
});

languageSwitch?.addEventListener("click", () => {
  updateLanguage(currentLanguage === "tr" ? "en" : "tr");
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));
document.querySelectorAll("[data-project]").forEach((card) => {
  card.addEventListener("click", () => openProject(card.dataset.project));
});
document.querySelectorAll("[data-design]").forEach((card) => {
  card.addEventListener("click", () => openLightbox(card));
});

document.querySelectorAll(".modal-close").forEach((button) => {
  button.addEventListener("click", () => closeDialog(button.closest("dialog")));
});

[projectModal, lightbox].forEach((dialog) => {
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });
  dialog?.addEventListener("close", () => closeDialog(dialog));
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
});

window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 950) closeMenu();
  updateScrollUI();
});
window.addEventListener("load", () => window.setTimeout(hidePreloader, 350), { once: true });
window.setTimeout(hidePreloader, 1500);

document.querySelector("#year").textContent = String(new Date().getFullYear());
