const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const preloader = document.querySelector(".preloader");
const particleLayer = document.querySelector(".particles");
const revealItems = document.querySelectorAll(".reveal");
const discoverButton = document.querySelector("#discover-button");
const hiddenMessage = document.querySelector("#hidden-message");
const garden = document.querySelector(".magic-garden");
const pointerGlow = document.querySelector(".pointer-glow");

if (preloader) {
  window.setTimeout(() => preloader.remove(), reducedMotion ? 250 : 2450);
}

if (particleLayer && !reducedMotion) {
  const count = window.matchMedia("(max-width: 650px)").matches ? 14 : 28;
  const particles = document.createDocumentFragment();

  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.setProperty("--size", `${Math.random() * 2 + 1}px`);
    particle.style.setProperty("--duration", `${Math.random() * 13 + 15}s`);
    particle.style.setProperty("--delay", `${Math.random() * -24}s`);
    particle.style.setProperty("--sway", `${Math.random() * 70 - 35}px`);
    particle.style.setProperty("--opacity", `${Math.random() * 0.3 + 0.15}`);
    particles.append(particle);
  }

  particleLayer.append(particles);
}

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-in-view"));
}

if (discoverButton && hiddenMessage) {
  discoverButton.addEventListener("click", () => {
    const isOpening = discoverButton.getAttribute("aria-expanded") !== "true";
    discoverButton.setAttribute("aria-expanded", String(isOpening));
    hiddenMessage.setAttribute("aria-hidden", String(!isOpening));
    hiddenMessage.classList.toggle("is-visible", isOpening);
    discoverButton.querySelector(".button__label").textContent = isOpening
      ? "Yodda saqlang"
      : "Mo‘jizani kashf eting";
    discoverButton.querySelector(".button__icon").textContent = isOpening ? "✳" : "↗";
  });
}

const canUsePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reducedMotion;

if (canUsePointer && pointerGlow) {
  let pointerFrame = 0;
  let pointerX = 0;
  let pointerY = 0;

  document.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;

    if (!pointerFrame) {
      pointerFrame = window.requestAnimationFrame(() => {
        pointerGlow.style.left = `${pointerX}px`;
        pointerGlow.style.top = `${pointerY}px`;
        pointerGlow.style.opacity = "1";
        pointerFrame = 0;
      });
    }

    if (garden) {
      const bounds = garden.getBoundingClientRect();
      const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5;
      garden.style.setProperty("--pointer-x", `${relativeX * 13}px`);
      garden.style.setProperty("--pointer-y", `${relativeY * 13}px`);
    }
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    pointerGlow.style.opacity = "0";
    if (garden) {
      garden.style.setProperty("--pointer-x", "0px");
      garden.style.setProperty("--pointer-y", "0px");
    }
  });
}
