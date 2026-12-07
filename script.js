import { animate, inView } from "https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

// Image skeleton shimmer: keep the shimmer visible until each image loads.
document.querySelectorAll(".image-shell").forEach(shell => {
  shell.classList.add("is-loading");
  const img = shell.querySelector("img");
  if (!img) return;
  const finish = () => {
    shell.classList.remove("is-loading");
    img.classList.add("is-loaded");
  };
  if (img.complete && img.naturalWidth > 0) finish();
  else {
    img.addEventListener("load", finish, { once: true });
    img.addEventListener("error", () => shell.classList.remove("is-loading"), { once: true });
  }
});

// Smooth scrolling with Lenis. Native scrolling remains enabled for reduced-motion users.
let lenis = null;
if (!reduceMotion && window.Lenis) {
  lenis = new Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.15 });
  const raf = time => { lenis.raf(time); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}

// GSAP: hero entrance, floating artwork, and scroll-triggered section reveals.
if (!reduceMotion && window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
  intro.from(".eyebrow", { y: 16, opacity: 0, duration: .65 })
    .from(".hero h1", { y: 28, opacity: 0, duration: .85 }, "-=.35")
    .from(".hero-lead, .hero-actions, .hero-footnote", { y: 16, opacity: 0, duration: .65, stagger: .12 }, "-=.45")
    .from(".hero-visual", { scale: .94, opacity: 0, duration: 1 }, "-=.8");
  gsap.to(".hero-core", { y: -10, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
  gsap.to(".orbit-one", { rotation: 335, duration: 38, repeat: -1, ease: "none" });
  gsap.to(".orbit-two", { rotation: 408, duration: 48, repeat: -1, ease: "none" });
  gsap.utils.toArray(".section-kicker, .section-title, .about-copy, .wide-image, .about-side-note, .focus-card, .project-feature, .detail-card, .vision-panel, .principle, .founder-card, .contact-inner").forEach((el, i) => {
    gsap.from(el, {
      y: 28, opacity: 0, duration: .75, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true }
    });
  });
}

// Motion: subtle spring-like entrance for cards when they enter view.
if (!reduceMotion) {
  document.querySelectorAll(".focus-card, .detail-card").forEach((card, index) => {
    inView(card, () => {
      animate(card, { opacity: [0.65, 1], y: [12, 0], scale: [0.985, 1] }, {
        duration: .55, delay: index * .035, ease: [0.22, 1, 0.36, 1]
      });
    }, { amount: 0.18, once: true });
  });
}

// Pointer-aware card glow and small button micro-interaction.
document.querySelectorAll(".focus-card").forEach(card => {
  card.addEventListener("pointermove", event => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });
});
document.querySelectorAll(".magnetic").forEach(button => {
  button.addEventListener("pointermove", event => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = button.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * .08;
    const y = (event.clientY - rect.top - rect.height / 2) * .12;
    button.style.transform = `translate(${x}px, ${y - 2}px)`;
  });
  button.addEventListener("pointerleave", () => { button.style.transform = ""; });
});

// Hide the intro loader once the page and its initial images have had a moment to render.
window.addEventListener("load", () => {
  window.setTimeout(() => document.querySelector(".preloader")?.classList.add("is-hidden"), 450);
});
