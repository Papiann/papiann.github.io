/* Papiann Portfolio — interactions (no framework) */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme toggle (saved per visitor) ---------- */
  document.querySelectorAll(".theme-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  });

  /* ---------- Jakarta clock ---------- */
  const clocks = document.querySelectorAll("[data-clock]");
  const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Jakarta" });
  const tick = () => clocks.forEach((el) => (el.textContent = fmt.format(new Date())));
  if (clocks.length) { tick(); setInterval(tick, 1000 * 15); }

  /* ---------- Split text into chars / words ---------- */
  const splitChars = (el) => {
    const text = el.textContent;
    el.textContent = "";
    [...text].forEach((c, i) => {
      const s = document.createElement("span");
      s.className = "char"; s.style.setProperty("--i", i); s.textContent = c;
      el.appendChild(s);
    });
  };
  const splitWords = (el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    words.forEach((w, i) => {
      const s = document.createElement("span");
      s.className = "word"; s.style.setProperty("--i", i); s.textContent = w;
      el.appendChild(s);
      if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    });
  };
  document.querySelectorAll("[data-split='chars']").forEach(splitChars);
  document.querySelectorAll("[data-split='words']").forEach(splitWords);

  /* ---------- Home: big title swaps on card hover ---------- */
  const titles = document.querySelectorAll(".title h1");
  if (titles.length) {
    const byKey = {};
    titles.forEach((t) => (byKey[t.dataset.key] = t));
    let current = byKey.name;
    const show = (key) => {
      const next = byKey[key];
      if (!next || next === current) return;
      const prev = current;
      // park the incoming title below without animating, then slide it in
      next.classList.add("no-anim"); next.classList.remove("is-above", "is-active");
      next.offsetWidth; // reflow
      next.classList.remove("no-anim");
      next.classList.add("is-active");
      prev.classList.remove("is-active"); prev.classList.add("is-above");
      current = next;
    };
    document.querySelectorAll("[data-title]").forEach((card) => {
      card.addEventListener("mouseenter", () => show(card.dataset.title));
    });
    const grid = document.querySelector(".grid");
    grid && grid.addEventListener("mouseleave", () => show("name"));
    // Remove the intro class once the letters have landed, so swapping replays cleanly
    setTimeout(() => byKey.name && byKey.name.classList.remove("intro"), 2000);
  }

  /* ---------- Ticker: duplicate the list for a seamless loop (60 px/s) ---------- */
  document.querySelectorAll(".ticker-track").forEach((track) => {
    const list = track.querySelector("ul");
    const clone = list.cloneNode(true); clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
    const setDur = () => track.style.setProperty("--dur", (list.scrollWidth + 16) / 60 + "s");
    setDur(); addEventListener("resize", setDur);
  });
  document.querySelectorAll(".marquee-track").forEach((track) => {
    track.innerHTML += track.innerHTML;
    const setDur = () => track.style.setProperty("--dur", track.scrollWidth / 2 / 90 + "s");
    setDur(); addEventListener("resize", setDur);
  });

  /* ---------- Appear on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll("[data-appear]").forEach((el) => io.observe(el));

  /* ---------- Scroll-linked effects ---------- */
  const words = [...document.querySelectorAll(".about-intro .word")];
  const shots = [...document.querySelectorAll(".shot img")];
  const scaleEls = [...document.querySelectorAll("[data-scale-in]")];
  const onScroll = () => {
    const vh = innerHeight;
    // About intro: words brighten as they cross ~60% of the viewport
    for (const w of words) {
      const top = w.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (vh * 0.62 - top) / (vh * 0.12)));
      w.style.opacity = (0.2 + 0.8 * p).toFixed(3);
    }
    // Project images: gentle parallax
    for (const img of shots) {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const p = (r.top + r.height / 2 - vh / 2) / (vh + r.height); // -0.5..0.5
      img.style.setProperty("--py", (-p * r.height * 0.22).toFixed(1) + "px");
    }
    // About photo: scale 1.3 → 1 as it enters
    for (const el of scaleEls) {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9)));
      el.style.setProperty("--s", (1.3 - 0.3 * p).toFixed(4));
    }
  };
  if (words.length || shots.length || scaleEls.length) {
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();
  }

  /* ---------- Smooth scroll (Lenis, like the Framer site) ---------- */
  if (window.Lenis && !reduce && !document.body.classList.contains("home")) {
    const lenis = new Lenis({ lerp: 0.1 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    lenis.on("scroll", onScroll);
  }

  /* ---------- Page transitions ---------- */
  // Drop the enter animation once finished so nothing stays clipped/composited
  document.querySelectorAll(".page").forEach((el) => el.addEventListener("animationend", (ev) => {
    if (ev.target === el && ev.animationName === "page-in") el.classList.add("entered");
  }));
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.href === location.href || a.hasAttribute("download") || url.protocol !== location.protocol) return;
    if (url.pathname === location.pathname && url.hash) return;
    e.preventDefault();
    if (reduce) { location.href = url.href; return; }
    document.body.classList.add("is-leaving");
    setTimeout(() => (location.href = url.href), 550);
  });
  // Restore state when coming back via the browser's back button (bfcache)
  addEventListener("pageshow", (e) => { if (e.persisted) document.body.classList.remove("is-leaving"); });
})();
