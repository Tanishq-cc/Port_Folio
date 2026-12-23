const portfolioEmail = "gtanishq61@gmail.com";

document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
const themeButton = document.querySelector(".theme-toggle");
const siteHeader = document.querySelector(".site-header");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const navigationLinks = navigation
  ? Array.from(navigation.querySelectorAll('a[href^="#"]'))
  : [];

// Keep the mobile menu's visual state and accessibility state in sync.
function closeMenu() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  navigation.classList.remove("is-open");
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Open navigation menu" : "Close navigation menu",
    );
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (
      menuButton.getAttribute("aria-expanded") === "true" &&
      !navigation.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    themeButton.setAttribute("aria-pressed", String(nextTheme === "dark"));
    themeButton.setAttribute(
      "aria-label",
      nextTheme === "dark" ? "Switch to light mode" : "Switch to dark mode",
    );
    if (themeColorMeta) {
      themeColorMeta.content = nextTheme === "dark" ? "#191816" : "#F5F3ED";
    }
  });
}

function updateHeaderAndNavigation() {
  if (siteHeader) {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  const marker = window.innerHeight * 0.38;
  let activeSection = null;
  navigationLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section && section.getBoundingClientRect().top <= marker) {
      activeSection = section.id;
    }
  });

  navigationLinks.forEach((link) => {
    if (link.getAttribute("href") === `#${activeSection}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", updateHeaderAndNavigation, { passive: true });
window.addEventListener("resize", updateHeaderAndNavigation);
updateHeaderAndNavigation();

// Reveal sections as they enter the viewport; show them immediately if unsupported.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!portfolioEmail) {
      formStatus.dataset.state = "error";
      formStatus.textContent = "The contact email address is not configured.";
      return;
    }

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`,
    );

    formStatus.dataset.state = "success";
    formStatus.textContent = "Opening your email app…";
    window.location.href = `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;
  });
}
