window.addEventListener("DOMContentLoaded", () => {

  /* ================= PRELOADER ================= */
  const preloader = document.getElementById("preloader");

  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("loaded");
      document.body.style.overflow = "auto";
    }, 1000);

    setTimeout(() => {
      preloader.classList.add("fade-away");

      setTimeout(() => {
        preloader.style.display = "none";
        document.body.style.overflow = "auto";
      }, 800);

    }, 3000);
  }

  /* ================= CURSOR ================= */
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursorDot) {
      cursorDot.style.left = mouseX + "px";
      cursorDot.style.top = mouseY + "px";
    }
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    if (cursorRing) {
      cursorRing.style.left = ringX + "px";
      cursorRing.style.top = ringY + "px";
    }

    requestAnimationFrame(animateRing);
  }

  animateRing();

  window.addEventListener("mousedown", () => {
    document.body.classList.add("cursor-active");
  });

  window.addEventListener("mouseup", () => {
    document.body.classList.remove("cursor-active");
  });

});
const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

if (isTouchDevice) {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");

  if (dot) dot.style.display = "none";
  if (ring) ring.style.display = "none";

  document.body.style.cursor = "auto";
}