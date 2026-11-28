function hasScrollBehavior() {
  return "scrollBehavior" in document.documentElement.style;
}

function prefersReducedMotion() {
  return (
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function scrollToTop() {
  if (prefersReducedMotion() || !hasScrollBehavior()) {
    window.scrollTo(0, 0);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function toggleScrollUpButton() {
  var btn = document.getElementById("scroll-to-top");
  if (!btn) return;
  btn.classList.toggle("is-visible", window.scrollY >= 350);
}

document.addEventListener("DOMContentLoaded", function () {
  var btn = document.getElementById("scroll-to-top");
  if (!btn) return;

  window.addEventListener("scroll", toggleScrollUpButton, { passive: true });
  btn.addEventListener("click", scrollToTop);
  toggleScrollUpButton();
});
