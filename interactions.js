const toTop = document.getElementById("toTop");

window.addEventListener(
  "scroll",
  () => {
    toTop.classList.toggle("show", window.scrollY > 600);
  },
  { passive: true }
);

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
