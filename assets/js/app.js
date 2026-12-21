(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Header clock uses the visitor's local time.
  const clock = $("#clock");
  const updateClock = () => {
    if (clock) clock.textContent = new Intl.DateTimeFormat(undefined, {
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    }).format(new Date());
  };
  updateClock();
  window.setInterval(updateClock, 1000);

  // Mobile sidebar.
  const sidebar = $("#sidebar");
  const menuToggle = $("#menu-toggle");
  const scrim = $("#sidebar-scrim");
  const closeMenu = () => {
    sidebar?.classList.remove("open");
    scrim?.classList.remove("visible");
    menuToggle?.setAttribute("aria-expanded", "false");
  };
  menuToggle?.addEventListener("click", () => {
    const opened = sidebar?.classList.toggle("open") ?? false;
    scrim?.classList.toggle("visible", opened);
    menuToggle.setAttribute("aria-expanded", String(opened));
  });
  scrim?.addEventListener("click", closeMenu);
  $$(".side-nav a").forEach(link => link.addEventListener("click", closeMenu));

  // Highlight the current in-page section while scrolling.
  const navLinks = $$('.side-nav a[href^="#"]');
  const sections = navLinks.map(link => $(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "page");
          else link.removeAttribute("aria-current");
        });
      });
    }, {rootMargin: "-25% 0px -65% 0px"});
    sections.forEach(section => observer.observe(section));
  }

  // Count up known dashboard values when their cards enter the viewport.
  const counters = $$(".counter");
  const animateCounter = element => {
    const target = Number(element.dataset.count || 0);
    const start = performance.now();
    const duration = 850;
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      element.textContent = String(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    }), {threshold: .35});
    counters.forEach(counter => counterObserver.observe(counter));
  } else counters.forEach(animateCounter);

  // Lightweight canvas sparklines; no external chart library required.
  const drawSparkline = canvas => {
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(rect.width * ratio));
    canvas.height = Math.max(1, Math.round(rect.height * ratio));
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    const values = (canvas.dataset.values || "").split(",").map(Number).filter(Number.isFinite);
    if (values.length < 2) return;
    const w = rect.width, h = rect.height, pad = 3;
    const min = Math.min(...values), max = Math.max(...values), range = max - min || 1;
    const points = values.map((value, index) => ({
      x: pad + index * (w - pad * 2) / (values.length - 1),
      y: h - pad - ((value - min) / range) * (h - pad * 2)
    }));
    ctx.beginPath();
    points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
    ctx.strokeStyle = "#7f91ee";
    ctx.lineWidth = 1.7;
    ctx.stroke();
    const last = points[points.length - 1];
    ctx.beginPath(); ctx.arc(last.x, last.y, 2.3, 0, Math.PI * 2);
    ctx.fillStyle = "#7fe4c3"; ctx.fill();
  };

  // Canvas donut: illustrative categories, not skill scores.
  const donut = $("#skills-chart");
  const drawDonut = () => {
    if (!donut) return;
    const size = Math.min(190, donut.parentElement.clientWidth);
    const ratio = window.devicePixelRatio || 1;
    donut.width = Math.round(size * ratio);
    donut.height = Math.round(size * ratio);
    donut.style.width = size + "px";
    donut.style.height = size + "px";
    const ctx = donut.getContext("2d");
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    const data = [{value: 34,color:"#6c5ce7"},{value: 33,color:"#5b9cf6"},{value: 33,color:"#2ed573"}];
    let angle = -Math.PI / 2;
    data.forEach(part => {
      const next = angle + Math.PI * 2 * part.value / 100;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * .39, angle, next);
      ctx.strokeStyle = part.color;
      ctx.lineWidth = 17;
      ctx.lineCap = "round";
      ctx.stroke();
      angle = next;
    });
  };

  const redrawCanvases = () => {
    $$(".sparkline").forEach(drawSparkline);
    drawDonut();
  };
  redrawCanvases();
  let resizeFrame;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(redrawCanvases);
  });

  // Reveal sections as they enter the viewport.
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }), {threshold: .08});
    $$(".panel,.kpi-card").forEach(element => revealObserver.observe(element));
  }
})();