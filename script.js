const menu = document.querySelector("details");
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target) || event.target.closest("a"))
    menu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const hero = document.querySelector(".hero");
const atmosphere = document.querySelector(".atmosphere");
const book = document.querySelector(".float");
let frame = 0;

function paint() {
  frame = 0;
  const offset = Math.min(window.scrollY, hero.offsetHeight);
  atmosphere.style.transform = `translate3d(0,${offset * 0.18}px,0)`;
  book.style.transform = `translate3d(0,${-offset * 0.06}px,0)`;
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(paint);
}

function updateMotion() {
  if (motion.matches) {
    window.removeEventListener("scroll", schedule);
    cancelAnimationFrame(frame);
    frame = 0;
    book.style.transform = atmosphere.style.transform = "";
  } else {
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
  }
}

motion.addEventListener("change", updateMotion);
updateMotion();

if ("IntersectionObserver" in window && !motion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll("main .wrap section").forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
  });
}
