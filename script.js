(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const hasGsap = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";

  $("#yr").textContent = new Date().getFullYear();

  // Image skeleton: remove shimmer once each image has loaded
  $$(".skel").forEach((box) => {
    const img = $("img", box);
    if (!img) return box.classList.add("loaded");
    const done = () => box.classList.add("loaded");
    img.complete ? done() : (img.addEventListener("load", done), img.addEventListener("error", done));
  });

  // Mobile menu (Motion for the transition when available)
  const burger = $("#burger"), menu = $("#menu");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", open);
    burger.firstElementChild.textContent = open ? "Close" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
    if (!matchMedia("(max-width: 860px)").matches) return;
    if (!reduce && window.Motion) {
      menu.classList.add("open");
      Motion.animate(menu, { opacity: open ? [0, 1] : [1, 0] }, { duration: 0.3 }).finished.then(() => {
        if (!open) menu.classList.remove("open");
      });
    } else menu.classList.toggle("open", open);
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));

  // Smooth scroll
  let lenis;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    if (hasGsap) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => (lenis.raf(t), requestAnimationFrame(raf));
      requestAnimationFrame(raf);
    }
  }

  // Anchor links
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const target = $(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      if (burger.getAttribute("aria-expanded") === "true") setMenu(false);
      lenis ? lenis.scrollTo(target, { offset: 0 }) : target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", a.getAttribute("href"));
    })
  );

  // Active nav link
  const links = $$(".menu a");
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle("on", l.getAttribute("href") === "#" + en.target.id));
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  $$("main section[id]").forEach((s) => io.observe(s));

  if (reduce || !hasGsap) return;
  gsap.registerPlugin(ScrollTrigger);

  // Hero: headline lines rise once; photo fades in
  gsap.from(".ln > span", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.1, delay: 0.15 });
  gsap.from(".hero-photo, .hero-copy, .hero-meta", { opacity: 0, y: 20, duration: 0.9, ease: "power2.out", stagger: 0.12, delay: 0.5 });

  // Scroll reveals (text only)
  $$("[data-reveal]").forEach((el) =>
    gsap.from(el, { opacity: 0, y: 28, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } })
  );

  // Gentle parallax, images only
  $$("[data-parallax]").forEach((img) =>
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } })
  );
})();
