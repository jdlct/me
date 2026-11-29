const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover)").matches;
const navbar = document.getElementById("navbar");
const nav = document.getElementById("nav");
const progress = document.getElementById("progress");

document.querySelectorAll("section h2").forEach((h) => {
  const words = h.textContent.trim().split(/\s+/);
  h.innerHTML = words
    .map((word, i) => `<span class="w"><span style="--i:${i}">${word}</span></span>`)
    .join(" ");
});

let lastY = 0;

window.addEventListener(
  "scroll",
  () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    const menuOpen = nav.classList.contains("open");
    navbar.classList.toggle("hide", !menuOpen && y > lastY && y > 240);
    lastY = y;
  },
  { passive: true }
);

if (!reduceMotion && canHover) {
  const monitor = document.getElementById("monitor");
  const monitorWrap = document.getElementById("monitorWrap");

  if (monitor && monitorWrap) {
    monitorWrap.addEventListener("pointermove", (e) => {
      const r = monitorWrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      monitor.style.setProperty("--ry", `${(x * 14).toFixed(2)}deg`);
      monitor.style.setProperty("--rx", `${(6 - y * 12).toFixed(2)}deg`);
    });
    monitorWrap.addEventListener("pointerleave", () => {
      monitor.style.setProperty("--rx", "6deg");
      monitor.style.setProperty("--ry", "0deg");
    });
  }

  document.querySelectorAll(".stats > div, .contact-box").forEach((el) => {
    el.classList.add("spotlight");
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--sx", `${e.clientX - r.left}px`);
      el.style.setProperty("--sy", `${e.clientY - r.top}px`);
    });
  });

  document.querySelectorAll(".btn").forEach((btn) => {
    btn.classList.add("magnetic");
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.15;
      const y = (e.clientY - r.top - r.height / 2) * 0.15;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
}
