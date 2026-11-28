// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// Custom cursor
const cursor = document.querySelector(".cursor");
const cursorRing = document.querySelector(".cursor-ring");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.addEventListener("mousemove", event => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;

    cursorRing.style.left = `${event.clientX}px`;
    cursorRing.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll("a, button").forEach(element => {
    element.addEventListener("mouseenter", () => cursorRing.classList.add("hovering"));
    element.addEventListener("mouseleave", () => cursorRing.classList.remove("hovering"));
  });
}

// Filter karya
const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    const selectedFilter = button.dataset.filter;

    projectCards.forEach(card => {
      const showCard =
        selectedFilter === "all" || card.dataset.category === selectedFilter;

      card.classList.toggle("hidden", !showCard);
    });
  });
});

// Creative lab controls
const experimentShape = document.querySelector("#experimentShape");
const changeColorButton = document.querySelector("#changeColor");
const changeShapeButton = document.querySelector("#changeShape");
const resetButton = document.querySelector("#resetLab");

const gradients = [
  "linear-gradient(135deg, #4de4ff, #3677ff, #9a5bff)",
  "linear-gradient(135deg, #ff5e9c, #9a5bff, #3677ff)",
  "linear-gradient(135deg, #d8ff52, #4de4ff, #3677ff)",
  "linear-gradient(135deg, #ff9f43, #ff5e9c, #9a5bff)",
  "linear-gradient(135deg, #55f5a4, #4de4ff, #3677ff)"
];

const shapes = [
  "35%",
  "50%",
  "10%",
  "50% 10% 50% 10%",
  "10% 50% 10% 50%"
];

let colorIndex = 0;
let shapeIndex = 0;

changeColorButton.addEventListener("click", () => {
  colorIndex = (colorIndex + 1) % gradients.length;
  experimentShape.style.background = gradients[colorIndex];
});

changeShapeButton.addEventListener("click", () => {
  shapeIndex = (shapeIndex + 1) % shapes.length;
  experimentShape.style.borderRadius = shapes[shapeIndex];
  experimentShape.style.transform = `rotate(${shapeIndex * 18}deg)`;
});

resetButton.addEventListener("click", () => {
  colorIndex = 0;
  shapeIndex = 0;
  experimentShape.style.background = gradients[0];
  experimentShape.style.borderRadius = shapes[0];
  experimentShape.style.transform = "rotate(0deg)";
});

// Reveal animation saat elemen masuk layar
const revealTargets = document.querySelectorAll(
  ".section-heading, .about-content, .project-card, .timeline-item, .lab-panel"
);

revealTargets.forEach(element => element.classList.add("reveal"));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(element => revealObserver.observe(element));