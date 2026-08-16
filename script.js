const translations = {
  tr: {
    navProjects: "Projeler",
    navDesigns: "Tasarımlar",
    navAbout: "Hakkımda",
    navContact: "İletişim",

    heroEyebrow: "Developer • Designer • Creator",
    heroTitle1: "Hadi birlikte bir şeyler",
    heroTitle2: "yapalım.",

    heroText:
      "Discord botları, web siteleri, görsel tasarımlar ve airsnowz adı altında geliştirdiğim yaratıcı projeler.",

    viewWork: "Çalışmalarımı Gör",

    selectedWork: "Öne Çıkan Çalışmalar",
    projectsTitle: "Projeler",

    creativeWork: "Yaratıcı Çalışmalar",
    designsTitle: "Tasarımlar",

    whoAmI: "Ben Kimim?",
    aboutTitle: "Hakkımda",

    aboutText:
      "Discord botları, web siteleri, arayüzler ve görsel tasarımlar geliştiriyorum. Temiz, kullanışlı ve görsel olarak güçlü dijital projeler üretmeye odaklanıyorum.",

    contactSmall: "Aklında bir proje mi var?",
    contactTitle: "Birlikte bir şeyler üretelim.",
    contactButton: "İletişime Geç"
  },

  en: {
    navProjects: "Projects",
    navDesigns: "Designs",
    navAbout: "About",
    navContact: "Contact",

    heroEyebrow: "Developer • Designer • Creator",
    heroTitle1: "I build digital",
    heroTitle2: "experiences.",

    heroText:
      "Discord bots, websites, visual designs and creative projects built under the airsnowz name.",

    viewWork: "View My Work",

    selectedWork: "Selected Work",
    projectsTitle: "Projects",

    creativeWork: "Creative Work",
    designsTitle: "Designs",

    whoAmI: "Who I Am",
    aboutTitle: "About Me",

    aboutText:
      "I create Discord bots, websites, interfaces and visual designs. My focus is building clean, useful and visually strong digital projects.",

    contactSmall: "Have a project in mind?",
    contactTitle: "Let's build something.",
    contactButton: "Contact Me"
  }
};

let currentLanguage = "tr";

const languageButton = document.getElementById("languageToggle");

function changeLanguage(language) {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });

  document.documentElement.lang = language;

  languageButton.textContent = language === "tr" ? "EN" : "TR";

  currentLanguage = language;

  localStorage.setItem("language", language);
}

languageButton.addEventListener("click", () => {
  changeLanguage(currentLanguage === "tr" ? "en" : "tr");
});

const savedLanguage = localStorage.getItem("language") || "tr";

changeLanguage(savedLanguage);

const designCards = document.querySelectorAll(".design-card");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

designCards.forEach((card) => {
  card.addEventListener("click", () => {
    const image = card.dataset.image;

    lightboxImage.src = image;
    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

