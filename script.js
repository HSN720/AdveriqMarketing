const reveals = document.querySelectorAll(".reveal");
const nav = document.querySelector(".nav");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".nav-link");
const sections = Array.from(document.querySelectorAll("header[id], section[id]"));
const form = document.querySelector(".contact-form");
const formMessage = document.querySelector(".form-message");
const serviceCards = document.querySelectorAll("[data-service]");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

reveals.forEach((element) => revealObserver.observe(element));

if (nav && navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const setActiveLink = (id) => {
  navLinks.forEach((link) => {
    const isMatch = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("active", isMatch);
  });
};

const updateActiveSection = () => {
  const scrollPosition = window.scrollY + 140;
  let currentSection = sections[0];

  sections.forEach((section) => {
    if (section.offsetTop <= scrollPosition) {
      currentSection = section;
    }
  });

  if (currentSection?.id) {
    setActiveLink(currentSection.id);
  }
};

updateActiveSection();
window.addEventListener("scroll", updateActiveSection, { passive: true });

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (nav) {
      nav.classList.remove("nav-open");
    }

    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
});

serviceCards.forEach((card) => {
  const trigger = card.querySelector(".service-trigger");

  if (!trigger) {
    return;
  }

  trigger.addEventListener("click", () => {
    const isOpen = card.classList.contains("is-open");

    serviceCards.forEach((item) => {
      item.classList.remove("is-open");
      const itemTrigger = item.querySelector(".service-trigger");

      if (itemTrigger) {
        itemTrigger.setAttribute("aria-expanded", "false");
      }
    });

    if (!isOpen) {
      card.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
});

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const button = form.querySelector("button");

    if (button) {
      button.disabled = true;
      button.textContent = "Message Sent";
    }

    if (formMessage) {
      formMessage.textContent = "Thank you. We will get back to you shortly.";
    }

    form.reset();
  });
}
