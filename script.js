document.getElementById("year").textContent = new Date().getFullYear();

const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const navLinks = nav.querySelectorAll("a");

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("section[id]").forEach((section) => spyObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 0.1}s`;
  revealObserver.observe(el);
});

const phrases = ["A student", "A coding enthusiast", "Where design meets code"];
const typed = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover)").matches;

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const current = phrases[phraseIndex];
  typed.textContent = current.substring(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(type, 110);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(type, 50);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(type, deleting ? 1800 : 400);
  }
}

if (reduceMotion) {
  typed.textContent = phrases[0];
} else {
  type();
}

if (canHover && !reduceMotion) {
  const root = document.documentElement;
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");

  let mx = -100;
  let my = -100;
  let rx = -100;
  let ry = -100;
  let scale = 1;
  let targetScale = 1;
  let hovering = false;
  let pressed = false;

  const updateScale = () => {
    targetScale = (hovering ? 1.8 : 1) * (pressed ? 0.8 : 1);
  };

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    root.classList.add("cursor-ready");
  });

  window.addEventListener("mouseout", (e) => {
    if (!e.relatedTarget) root.classList.remove("cursor-ready");
  });

  document.addEventListener("mouseover", (e) => {
    hovering = !!e.target.closest("a, button, .btn, .tags span, .socials a");
    ring.classList.toggle("hover", hovering);
    updateScale();
  });

  window.addEventListener("mousedown", () => {
    pressed = true;
    updateScale();
  });

  window.addEventListener("mouseup", () => {
    pressed = false;
    updateScale();
  });

  const frame = () => {
    rx += (mx - rx) * 0.2;
    ry += (my - ry) * 0.2;
    scale += (targetScale - scale) * 0.2;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${scale})`;
    requestAnimationFrame(frame);
  };
  frame();

  root.classList.add("has-custom-cursor");
}
