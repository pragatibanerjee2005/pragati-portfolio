const revealElements = document.querySelectorAll(".reveal");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const revealOnScroll = () => {
  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 90) {
      el.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

if (window.tsParticles) {
  window.tsParticles.load("particles-bg", {
    fullScreen: { enable: false },
    fpsLimit: 60,
    particles: {
      number: { value: 45, density: { enable: true, area: 900 } },
      color: { value: ["#6ee7ff", "#8b7cff", "#33d69f"] },
      shape: { type: "circle" },
      opacity: { value: 0.35 },
      size: { value: { min: 1, max: 3 } },
      links: {
        enable: true,
        distance: 130,
        color: "#8b7cff",
        opacity: 0.2,
        width: 1
      },
      move: {
        enable: true,
        speed: 1,
        outModes: { default: "bounce" }
      }
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: "repulse" },
        resize: true
      },
      modes: {
        repulse: { distance: 60, duration: 0.35 }
      }
    },
    detectRetina: true
  });
}
