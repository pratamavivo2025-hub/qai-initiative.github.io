(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const hasGsap = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
  const loader = $("#loader");

  $("#yr").textContent = new Date().getFullYear();

  // Skeleton shimmer
  $$(".skel").forEach((box) => {
    const img = $("img", box), done = () => box.classList.add("loaded");
    if (!img || img.complete) return done();
    img.addEventListener("load", done); img.addEventListener("error", done);
  });

  // Menu (Motion)
  const burger = $("#burger"), menu = $("#menu");
  const small = () => matchMedia("(max-width: 860px)").matches;
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", open);
    burger.firstElementChild.textContent = open ? "Close" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
    if (!small()) return;
    if (!reduce && window.Motion) {
      menu.classList.add("open");
      Motion.animate(menu, { opacity: open ? [0, 1] : [1, 0] }, { duration: 0.3 }).finished.then(() => !open && menu.classList.remove("open"));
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
    } else { const raf = (t) => (lenis.raf(t), requestAnimationFrame(raf)); requestAnimationFrame(raf); }
    lenis.stop();
  }

  // Anchors
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const t = $(a.getAttribute("href")); if (!t) return;
    e.preventDefault();
    if (burger.getAttribute("aria-expanded") === "true") setMenu(false);
    lenis ? lenis.scrollTo(t, { offset: 0 }) : t.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", a.getAttribute("href"));
  }));

  // Nav indicator (Motion) + active section
  const links = $$(".menu a"), ind = $("#ind");
  let active = links[0];
  const moveInd = (l, instant) => {
    if (small() || !l) return;
    const to = { transform: `translateX(${l.offsetLeft}px)`, width: `${l.offsetWidth}px` };
    window.Motion && !instant && !reduce ? Motion.animate(ind, to, { duration: 0.45, ease: [0.7, 0, 0.2, 1] }) : Object.assign(ind.style, to);
  };
  links.forEach((l) => { l.addEventListener("mouseenter", () => moveInd(l)); l.addEventListener("focus", () => moveInd(l)); });
  menu.addEventListener("mouseleave", () => moveInd(active));
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    const id = en.target.id === "manifesto" ? "home" : en.target.id === "founders" ? "about" : en.target.id;
    const l = links.find((x) => x.getAttribute("href") === "#" + id);
    if (!l) return;
    links.forEach((x) => x.classList.toggle("on", x === l)); active = l; moveInd(l);
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => io.observe(s));
  moveInd(active, true);

  // Reduced motion or no GSAP: static experience
  if (reduce || !hasGsap) { loader.remove(); $("#research").classList.add("flat"); return; }
  gsap.registerPlugin(ScrollTrigger);

  // Split text helpers
  const chars = (el) => { const t = el.textContent; el.textContent = ""; el.setAttribute("aria-hidden", "true");
    [...t].forEach((c) => { const s = document.createElement("span"); s.className = "ch"; s.textContent = c; el.append(s); }); return $$(".ch", el); };
  const words = (el) => { const f = document.createDocumentFragment();
    el.childNodes.forEach((n) => n.textContent.split(/(\s+)/).forEach((p) => {
      if (!p.trim()) return f.append(p);
      const s = document.createElement("span"); s.className = "wd " + (n.nodeType === 1 ? "kw" : ""); s.textContent = p;
      if (n.nodeType === 1) { s.style.cssText = "color:var(--lime);font-family:var(--serif);font-style:italic;font-weight:400"; }
      s.style.display = "inline-block"; f.append(s);
    }));
    el.textContent = ""; el.append(f); return $$(".wd", el); };

  const heroChars = $$("#h1 .sp").flatMap(chars);
  const wds = words($("#words"));
  gsap.set(heroChars, { yPercent: 115, rotate: 8 });
  gsap.set("#heroPhoto", { clipPath: "inset(100% 0 0 0)" });
  gsap.set("#heroPhoto img", { scale: 1.3 });
  gsap.set([".hero-meta", ".hero-foot"], { opacity: 0, y: 16 });

  // Intro: counter, then loader lifts, then hero sequence
  let started = false;
  const intro = () => {
    if (started) return; started = true;
    const tl = gsap.timeline({ onComplete: () => { loader.remove(); lenis && lenis.start(); ScrollTrigger.refresh(); } });
    tl.to(loader, { yPercent: -100, duration: 0.9, ease: "power4.inOut" })
      .to(heroChars, { yPercent: 0, rotate: 0, duration: 1.1, ease: "power4.out", stagger: 0.03 }, "-=0.35")
      .to("#heroPhoto", { clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "power4.inOut" }, "<0.1")
      .to("#heroPhoto img", { scale: 1, duration: 1.6, ease: "power3.out" }, "<")
      .to([".hero-meta", ".hero-foot"], { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power2.out" }, "-=0.9");
  };
  const counter = { v: 0 }, n = $("#ldn");
  gsap.to(counter, { v: 100, duration: 1.3, ease: "power2.inOut", onUpdate: () => (n.textContent = String(Math.round(counter.v)).padStart(3, "0")), onComplete: intro });
  setTimeout(intro, 4500);

  // Hero photo follows cursor slightly; hero drifts on scroll
  if (fine) {
    const qx = gsap.quickTo("#heroPhoto", "x", { duration: 0.8, ease: "power3" }), qy = gsap.quickTo("#heroPhoto", "y", { duration: 0.8, ease: "power3" });
    $(".hero").addEventListener("mousemove", (e) => { qx((e.clientX / innerWidth - 0.5) * -30); qy((e.clientY / innerHeight - 0.5) * -30); });
  }
  gsap.to("#h1", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Manifesto: pinned, words light up with scroll
  gsap.set(wds, { opacity: 0.18 });
  gsap.to(wds, { opacity: 1, ease: "none", stagger: 0.5, scrollTrigger: { trigger: ".manifesto", start: "top top", end: "+=110%", pin: true, scrub: 0.6 } });

  // Image clip reveals with inner parallax
  $$("[data-clip]").forEach((f) => {
    const st = { trigger: f, start: "top 90%", end: "top 25%", scrub: true };
    gsap.fromTo(f, { clipPath: "inset(14% 14% 14% 14%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: st });
    gsap.fromTo($("img", f), { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { ...st, end: "bottom top" } });
  });

  // About headline: mask drift
  gsap.from(".about h2 em", { xPercent: -30, opacity: 0, ease: "none", scrollTrigger: { trigger: ".about h2", start: "top 80%", end: "top 40%", scrub: true } });

  // Research: pinned horizontal sequence (desktop)
  const mm = gsap.matchMedia();
  mm.add("(min-width: 861px)", () => {
    const track = $("#track"), dist = () => track.scrollWidth - innerWidth;
    gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: "#research", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.7, invalidateOnRefresh: true } });
  });
  mm.add("(max-width: 860px)", () => {
    $$(".rs:not(.rs-intro)").forEach((p) => gsap.from(p, { y: 50, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: p, start: "top 85%", once: true } }));
  });

  // Projects title and principles: staggered entrances (once each)
  gsap.from(".pj", { yPercent: 25, opacity: 0, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".pj", start: "top 85%", once: true } });
  gsap.from(".pr li", { xPercent: (i) => (i % 2 ? 12 : -12), opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: ".pr", start: "top 80%", once: true } });
  gsap.from(".names, .contact h2", { yPercent: 30, opacity: 0, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".founders", start: "top 70%", once: true } });

  // Magnetic buttons (pointer only; keyboard focus unaffected)
  if (fine) {
    $$("[data-magnetic]").forEach((el) => {
      const qx = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" }), qy = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
      el.addEventListener("mousemove", (e) => { const r = el.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * 0.25); qy((e.clientY - r.top - r.height / 2) * 0.35); });
      el.addEventListener("mouseleave", () => { qx(0); qy(0); });
    });
    // Cursor ring
    const c = $("#cursor"), cx = gsap.quickTo(c, "x", { duration: 0.25, ease: "power3" }), cy = gsap.quickTo(c, "y", { duration: 0.25, ease: "power3" });
    addEventListener("mousemove", (e) => { c.classList.add("on"); cx(e.clientX); cy(e.clientY); });
    document.addEventListener("mouseover", (e) => c.classList.toggle("big", !!e.target.closest("a, button, .pr li, .domains li")));
  }
})();
