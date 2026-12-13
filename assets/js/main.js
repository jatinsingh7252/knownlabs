/* ============ KnownLabs — site interactions ============ */
(function () {
  "use strict";

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- theme: light default, dark on toggle ---------- */
  const themeToggle = $("#themeToggle");
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("kl-theme", t); } catch (e) {}
  }
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  /* ---------- mobile menu ---------- */
  const burger = $("#burger"), mmenu = $("#mmenu"), mclose = $("#mclose");
  function setMenuOpen(open) {
    if (!mmenu || !burger) return;
    mmenu.classList.toggle("open", open);
    mmenu.setAttribute("aria-hidden", open ? "false" : "true");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    if (open && mclose) mclose.focus();
    else if (!open) burger.focus();
  }
  if (burger && mmenu) {
    burger.addEventListener("click", () => setMenuOpen(true));
    if (mclose) mclose.addEventListener("click", () => setMenuOpen(false));
    $$("a", mmenu).forEach(a => a.addEventListener("click", () => {
      mmenu.classList.remove("open");
      mmenu.setAttribute("aria-hidden", "true");
      burger.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mmenu.classList.contains("open")) setMenuOpen(false);
    });
  }

  /* ---------- navbar: scrolled hairline + reading progress bar ---------- */
  const nav = $("#nav");
  const prog = document.createElement("div");
  prog.className = "scroll-progress";
  prog.setAttribute("aria-hidden", "true");
  document.body.prepend(prog);

  let scrollTick = false;
  let io = null;
  function revealVisible() {
    const h = window.innerHeight || document.documentElement.clientHeight;
    $$(".reveal:not(.in)").forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top <= h + 80) {
        el.classList.add("in");
        if (io) io.unobserve(el);
      }
    });
  }
  function onScroll() {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 24);
    revealVisible();
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(() => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
        prog.style.transform = "scaleX(" + pct.toFixed(4) + ")";
        scrollTick = false;
      });
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- interactive studio spotlight + magnetic buttons ---------- */
  if (!reduced && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const hero = $(".hlite");
    if (hero) {
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
        hero.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
      });
    }
    $$(".btn-primary, .btn-amber").forEach(btn => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
    });
  }

  /* ---------- staggered reveal on scroll ---------- */
  [".wdiff .wdiff-item", ".prows .prow", ".vlist .vrow", ".chapter", ".skillrow"].forEach(sel => {
    $$(sel).forEach((el, i) => {
      if (el.classList.contains("reveal") && !el.style.getPropertyValue("--d")) {
        el.style.setProperty("--d", ((i % 4) * 0.07).toFixed(2) + "s");
      }
    });
  });

  io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.01, rootMargin: "0px 0px 80px 0px" });
  $$(".reveal").forEach(el => io.observe(el));
  revealVisible();

  /* ---------- hero entrance (above-the-fold) ---------- */
  $$(".hlite .reveal, .mani-hero .reveal, .idx-hero .reveal, .mag-hero .reveal, .page-hero .reveal").forEach((el) => {
    io.unobserve(el);
    el.classList.add("in");
  });

  /* ---------- animated counters ---------- */
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      const el = e.target, target = parseInt(el.dataset.count || "0", 10);
      if (reduced || !target) { el.textContent = target || el.textContent; return; }
      const t0 = performance.now(), dur = 1300;
      (function tick(t) {
        const p = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * ease);
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }, { threshold: 0.6 });
  $$(".count").forEach(el => cio.observe(el));

  /* ---------- accordion (FAQ) + work card toggles + service index (delegated) ---------- */
  function sizeIndexRows(scope) {
    $$(".idx-row", scope || document).forEach(row => {
      const body = $(".idx-body", row);
      if (!body) return;
      body.style.maxHeight = row.classList.contains("open") ? body.scrollHeight + "px" : "0px";
    });
    $$(".faq-item.open .faq-a", scope || document).forEach(ans => {
      ans.style.maxHeight = ans.scrollHeight + "px";
    });
    $$(".work-card.open .work-more", scope || document).forEach(more => {
      more.style.maxHeight = more.scrollHeight + "px";
    });
  }

  function toggleWorkCard(card) {
    const more = $(".work-more", card);
    const btn = $(".work-toggle", card);
    if (!more) return;
    const willOpen = !card.classList.contains("open");
    card.classList.toggle("open", willOpen);
    if (btn) btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    more.style.maxHeight = willOpen ? more.scrollHeight + "px" : "0px";
  }

  document.addEventListener("click", (e) => {
    const q = e.target.closest(".faq-q");
    if (q) {
      const item = q.closest(".faq-item");
      const list = item.parentElement;
      const wasOpen = item.classList.contains("open");
      $$(".faq-item.open", list).forEach(i => {
        i.classList.remove("open");
        const b = $(".faq-q", i);
        const a = $(".faq-a", i);
        if (b) b.setAttribute("aria-expanded", "false");
        if (a) a.style.maxHeight = "0px";
      });
      if (!wasOpen) {
        item.classList.add("open");
        q.setAttribute("aria-expanded", "true");
        const a = $(".faq-a", item);
        if (a) a.style.maxHeight = a.scrollHeight + "px";
      }
      return;
    }

    const t = e.target.closest(".work-toggle");
    if (t) {
      toggleWorkCard(t.closest(".work-card"));
      return;
    }

    const card = e.target.closest(".work-card");
    if (card && !e.target.closest("a, button")) {
      toggleWorkCard(card);
      return;
    }

    const h = e.target.closest(".idx-head");
    if (h) {
      const row = h.closest(".idx-row");
      const wasOpen = row.classList.contains("open");
      $$(".idx-row.open", row.closest(".idx")).forEach(r => {
        r.classList.remove("open");
        $(".idx-head", r).setAttribute("aria-expanded", "false");
        $(".idx-body", r).style.maxHeight = "0px";
      });
      if (!wasOpen) {
        row.classList.add("open");
        h.setAttribute("aria-expanded", "true");
        const body = $(".idx-body", row);
        body.style.maxHeight = body.scrollHeight + "px";
      }
    }
  });
  window.addEventListener("resize", () => sizeIndexRows());
  sizeIndexRows();

  /* ---------- footer year ---------- */
  $$("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  /* ---------- render helpers ---------- */
  const CHECK = '<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg></span>';
  const ARROW = '<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>';
  const CHEV = '<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span>';

  function projectCard(p) {
    const cats = (p.categories || []).map(c => `<span>${esc(c)}</span>`).join("");
    const delivs = (p.deliverables || []).map(d => `<li>${CHECK}${esc(d)}</li>`).join("");
    const img = esc(p.image || p.image_url || "");
    const live = esc(p.live_url || "");
    return `
    <article class="work-card reveal">
      ${cats ? `<div class="work-tags">${cats}</div>` : ""}
      <div class="work-media">
        ${img ? `<img src="${img}" alt="${esc(p.title)}" loading="lazy" decoding="async">` : ""}
      </div>
      <div class="work-body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        ${delivs ? `<div class="work-more"><ul>${delivs}</ul></div>` : ""}
        <div class="work-meta">
          ${delivs ? `<button class="work-toggle" type="button" aria-expanded="false">Details ${CHEV}</button>` : "<span></span>"}
          ${live ? `<a class="work-link" href="${live}" target="_blank" rel="noopener">Visit live site ${ARROW}</a>` : ""}
        </div>
      </div>
    </article>`;
  }

  const SVC_ICONS = [
    '<svg viewBox="0 0 24 24"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="m12.296 3.464 3.02 3.956"/><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m6.18 5.276 3.1 3.899"/></svg>'
  ];

  function serviceCard(s, i) {
    const delivs = (s.deliverables || []).map(d => `<li>${CHECK}${esc(d)}</li>`).join("");
    return `
    <div class="svc reveal"><span class="num">0${(i % 6) + 1}</span>
      <div class="svc-icon" aria-hidden="true">${SVC_ICONS[i % SVC_ICONS.length]}</div>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.description)}</p>
      ${delivs ? `<ul style="list-style:none;display:grid;gap:8px;margin-top:16px">${delivs}</ul>` : ""}
    </div>`;
  }

  function faqItem(f, i) {
    const n = String((i || 0) + 1).padStart(2, "0");
    return `
    <div class="faq-item">
      <button class="faq-q" type="button" aria-expanded="false"><span class="fq-num">${n}</span><span class="fq-t">${esc(f.question)}</span> ${CHEV}</button>
      <div class="faq-a"><p>${esc(f.answer)}</p></div>
    </div>`;
  }

  const IDX_TAGS = ["Design & Build", "Design", "Build", "Growth", "Growth", "Content"];

  function serviceMenuRow(s, i) {
    return `
    <a class="menurow reveal" href="services.html">
      <span class="mnum">0${(i % 6) + 1}</span>
      <span class="mtitle">${esc(s.title)}</span>
      <span class="mdesc">${esc(s.description)}</span>
      <span class="marrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
    </a>`;
  }

  function projectFeature(p, i) {
    const cats = (p.categories || []).map(c => `<span>${esc(c)}</span>`).join("");
    const delivs = (p.deliverables || []).map(d => `<li>${CHECK}${esc(d)}</li>`).join("");
    const img = esc(p.image || p.image_url || "");
    const live = esc(p.live_url || "");
    return `
    <article class="feat reveal${i % 2 ? " flip" : ""}">
      <div class="fcol">
        ${cats ? `<div class="work-tags">${cats}</div>` : ""}
        <div class="fmedia">
          ${img ? `<img src="${img}" alt="${esc(p.title)}" loading="lazy" decoding="async">` : ""}
        </div>
      </div>
      <div class="fbody">
        <div class="kicker">Case 0${i + 1}</div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        ${delivs ? `<ul class="fdelivs">${delivs}</ul>` : ""}
        <div class="fmeta">
          ${live ? `<a class="work-link" href="${live}" target="_blank" rel="noopener">Visit live site ${ARROW}</a>` : ""}
          <a class="work-link" href="projects.html">More work ${ARROW}</a>
        </div>
      </div>
    </article>`;
  }

  function serviceIndexRow(s, i) {
    const delivs = (s.deliverables || []).map(d => `<span><i></i>${esc(d)}</span>`).join("");
    const wa = "https://wa.me/919835059241?text=" + encodeURIComponent("Hi KnownLabs! I'm interested in your " + s.title + " service.");
    return `
    <div class="idx-row${i === 0 ? " open" : ""}">
      <button class="idx-head" type="button" aria-expanded="${i === 0 ? "true" : "false"}">
        <span class="idx-num">/ 0${(i % 6) + 1}</span>
        <h2 class="idx-title">${esc(s.title)}</h2>
        <span class="idx-tag">${IDX_TAGS[i % IDX_TAGS.length]}</span>
        <span class="idx-plus" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>
      </button>
      <div class="idx-body">
        <div class="idx-body-in">
          <span class="sp"></span>
          <div>
            <p class="idx-desc">${esc(s.description)}</p>
            ${delivs ? `<div class="idx-delivs">${delivs}</div>` : ""}
            <a class="idx-cta" href="${wa}" target="_blank" rel="noopener">Enquire about ${esc(s.title)} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
          </div>
        </div>
      </div>
    </div>`;
  }

  function testimonialCard(t) {
    const initials = esc((t.name || "?").trim().split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase());
    const n = Math.max(1, Math.min(5, t.rating || 5));
    const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>';
    return `
    <div class="testi reveal">
      <div class="stars" aria-label="${n} out of 5 stars">${star.repeat(n)}</div>
      <p>“${esc(t.quote)}”</p>
      <div class="who"><div class="ava" aria-hidden="true">${initials}</div>
        <div><b>${esc(t.name)}</b><span>${esc([t.role, t.company].filter(Boolean).join(" · "))}</span></div>
      </div>
    </div>`;
  }

  function fmtBlogDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function inlineMd(text) {
    return esc(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function renderArticleBody(raw) {
    const lines = String(raw || "").split(/\r?\n/);
    const out = [];
    let inList = false;
    for (const line of lines) {
      const t = line.trim();
      if (!t) {
        if (inList) { out.push("</ul>"); inList = false; }
        continue;
      }
      if (t.startsWith("## ")) {
        if (inList) { out.push("</ul>"); inList = false; }
        out.push(`<h2>${inlineMd(t.slice(3))}</h2>`);
      } else if (t.startsWith("### ")) {
        if (inList) { out.push("</ul>"); inList = false; }
        out.push(`<h3>${inlineMd(t.slice(4))}</h3>`);
      } else if (t.startsWith("- ") || t.startsWith("* ")) {
        if (!inList) { out.push("<ul>"); inList = true; }
        out.push(`<li>${inlineMd(t.slice(2))}</li>`);
      } else {
        if (inList) { out.push("</ul>"); inList = false; }
        out.push(`<p>${inlineMd(t)}</p>`);
      }
    }
    if (inList) out.push("</ul>");
    return out.join("");
  }

  const STATIC_BLOG_SLUGS = new Set([
    "custom-website-cost-india",
    "ui-ux-mistakes-killing-conversions",
    "local-seo-checklist-bengaluru",
    "website-vs-mobile-app-startup",
    "short-form-reels-brand-hook-guide"
  ]);
  const IN_BLOG_SUBDIR = /\/blog\//i.test(location.pathname);

  function blogHref(slug) {
    const s = String(slug || "");
    if (STATIC_BLOG_SLUGS.has(s)) {
      return (IN_BLOG_SUBDIR ? "" : "blog/") + encodeURIComponent(s) + ".html";
    }
    return (IN_BLOG_SUBDIR ? "../" : "") + "blog.html?slug=" + encodeURIComponent(s);
  }

  function blogCard(b) {
    const dateStr = fmtBlogDate(b.published_at || b.created_at);
    const href = blogHref(b.slug);
    const cover = b.cover_image ? `<div class="blog-cover"><img src="${esc(b.cover_image)}" alt="${esc(b.title)}" loading="lazy" decoding="async"></div>` : "";
    return `
    <a class="blog-card reveal" href="${href}">
      ${cover}
      <div class="blog-body">
        <div class="blog-meta">
          <span class="blog-cat">${esc(b.category || "Insights")}</span>
          <span>${esc(b.read_time || "4 min read")}</span>
        </div>
        <h3>${esc(b.title)}</h3>
        <p>${esc(b.excerpt || "")}</p>
        <div class="blog-foot">
          <span>${esc(dateStr || "KnownLabs")}</span>
          <span class="blog-read">Read article ${ARROW}</span>
        </div>
      </div>
    </a>`;
  }

  /* ---------- hydrate dynamic sections (Supabase or static fallback) ---------- */
  async function hydrate() {
    try { KL.initSupabase(); } catch (e) { /* static fallback */ }

    const projMount = $("[data-projects]");
    if (projMount) {
      try {
        const limit = parseInt(projMount.dataset.projects || "0", 10);
        let projects = await KL.getProjects();
        if (limit > 0) projects = projects.slice(0, limit);
        if (projects.length) {
          const variant = projMount.dataset.projects;
          projMount.innerHTML = variant === "feature"
            ? projects.map(projectFeature).join("")
            : projects.map(projectCard).join("");
          $$(".reveal", projMount).forEach(el => io.observe(el));
        }
      } catch (e) { console.warn("projects:", e); }
    }

    const svcMount = $("[data-services]");
    if (svcMount) {
      try {
        const services = await KL.getServices();
        if (services.length) {
          const variant = svcMount.dataset.services;
          if (variant === "index") {
            svcMount.innerHTML = `<div class="idx reveal">${services.map(serviceIndexRow).join("")}</div>`;
            sizeIndexRows(svcMount);
          } else if (variant === "menu") {
            const mlimit = parseInt(svcMount.dataset.limit || "0", 10);
            const list = mlimit > 0 ? services.slice(0, mlimit) : services;
            svcMount.innerHTML = `<div class="menulist reveal">${list.map(serviceMenuRow).join("")}</div>`;
          } else {
            svcMount.innerHTML = services.map(serviceCard).join("");
          }
          $$(".reveal", svcMount).forEach(el => io.observe(el));
        }
      } catch (e) { console.warn("services:", e); }
    }

    const faqMount = $("[data-faqs]");
    if (faqMount) {
      try {
        const limit = parseInt(faqMount.dataset.faqs || "0", 10);
        let faqs = await KL.getFaqs();
        if (limit > 0) faqs = faqs.slice(0, limit);
        if (faqs.length) faqMount.innerHTML = faqs.map(faqItem).join("");
      } catch (e) { console.warn("faqs:", e); }
    }

    const tMount = $("[data-testimonials]");
    if (tMount) {
      try {
        const testimonials = await KL.getTestimonials();
        const section = tMount.closest("section");
        if (!testimonials.length) { if (section) section.style.display = "none"; }
        else {
          tMount.innerHTML = testimonials.map(testimonialCard).join("");
          $$(".reveal", tMount).forEach(el => io.observe(el));
        }
      } catch (e) {
        const section = tMount.closest("section");
        if (section) section.style.display = "none";
      }
    }

    const blogMount = $("[data-blogs]");
    if (blogMount) {
      try {
        const blogs = await KL.getBlogs();
        const filtersMount = $("[data-blog-filters]");
        let activeCat = "All";
        const cats = ["All", ...Array.from(new Set(blogs.map(b => b.category).filter(Boolean)))];

        const renderBlogs = () => {
          const list = activeCat === "All" ? blogs : blogs.filter(b => b.category === activeCat);
          blogMount.innerHTML = list.length
            ? list.map(blogCard).join("")
            : '<div class="blog-empty">No articles in this category yet.</div>';
          $$(".reveal", blogMount).forEach(el => { el.classList.add("in"); io.unobserve(el); });
        };

        if (filtersMount && cats.length > 1) {
          filtersMount.innerHTML = cats.map(c =>
            `<button class="blog-chip${c === activeCat ? " active" : ""}" type="button" data-cat="${esc(c)}">${esc(c)}</button>`
          ).join("");
          filtersMount.addEventListener("click", (e) => {
            const btn = e.target.closest(".blog-chip");
            if (!btn) return;
            activeCat = btn.dataset.cat;
            $$(".blog-chip", filtersMount).forEach(b => b.classList.toggle("active", b === btn));
            renderBlogs();
          });
        }
        renderBlogs();
      } catch (e) { console.warn("blogs:", e); }
    }

    const postMount = $("[data-blog-post]");
    if (postMount) {
      try {
        const slug = new URLSearchParams(location.search).get("slug");
        const allBlogs = await KL.getBlogs();
        const post = slug ? (await KL.getBlogBySlug(slug)) : allBlogs[0];
        if (!post) {
          postMount.innerHTML = `<div class="blog-empty"><h2>Article not found</h2><p style="margin:12px 0 22px">The article you are looking for may have moved or been unpublished.</p><a class="btn btn-primary" href="blogs.html">Browse all articles</a></div>`;
        } else {
          document.title = post.title + " — KnownLabs Blog";
          const isStatic = STATIC_BLOG_SLUGS.has(post.slug);
          const postUrl = isStatic
            ? "https://knownlabs.vercel.app/blog/" + encodeURIComponent(post.slug) + ".html"
            : "https://knownlabs.vercel.app/blog.html?slug=" + encodeURIComponent(post.slug);
          const descMeta = document.querySelector('meta[name="description"]');
          if (descMeta && post.excerpt) descMeta.setAttribute("content", post.excerpt);
          const canon = document.querySelector('link[rel="canonical"]');
          if (canon) canon.setAttribute("href", postUrl);
          const ogT = document.querySelector('meta[property="og:title"]');
          if (ogT) ogT.setAttribute("content", post.title + " — KnownLabs Blog");
          const ogD = document.querySelector('meta[property="og:description"]');
          if (ogD && post.excerpt) ogD.setAttribute("content", post.excerpt);
          const ogU = document.querySelector('meta[property="og:url"]');
          if (ogU) ogU.setAttribute("content", postUrl);
          const crumbTitle = $("[data-blog-crumb]");
          if (crumbTitle) crumbTitle.textContent = post.title;
          let ld = document.getElementById("article-ld");
          if (!ld) {
            ld = document.createElement("script");
            ld.id = "article-ld";
            ld.type = "application/ld+json";
            document.head.appendChild(ld);
          }
          ld.textContent = JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": post.title,
            "description": post.excerpt || "",
            "author": { "@type": "Person", "name": post.author || "Jatin Singh" },
            "publisher": { "@type": "Organization", "name": "KnownLabs", "logo": { "@type": "ImageObject", "url": "https://knownlabs.vercel.app/assets/img/logo-k.png" } },
            "datePublished": post.published_at || post.created_at || "",
            "mainEntityOfPage": postUrl,
            "image": post.cover_image || "https://knownlabs.vercel.app/assets/img/og-image.png"
          });

          const cover = post.cover_image ? `<div class="article-cover"><img src="${esc(post.cover_image)}" alt="${esc(post.title)}"></div>` : "";
          const dateStr = fmtBlogDate(post.published_at || post.created_at);
          postMount.innerHTML = `
            <a class="article-back" href="blogs.html">← Back to all articles</a>
            <header class="article-head">
              <span class="blog-cat">${esc(post.category || "Insights")}</span>
              <h1>${esc(post.title)}</h1>
              ${post.excerpt ? `<p class="article-sub">${esc(post.excerpt)}</p>` : ""}
              <div class="article-by">
                <span>By <strong>${esc(post.author || "Jatin Singh")}</strong></span>
                ${dateStr ? `<span>· ${esc(dateStr)}</span>` : ""}
                <span>· ${esc(post.read_time || "4 min read")}</span>
              </div>
            </header>
            ${cover}
            <div class="article-body">${renderArticleBody(post.content)}</div>
          `;
          const relMount = $("[data-blog-related]");
          if (relMount) {
            const related = allBlogs.filter(b => b.slug !== post.slug).slice(0, 3);
            if (related.length) {
              relMount.innerHTML = related.map(blogCard).join("");
              $$(".reveal", relMount).forEach(el => io.observe(el));
              revealVisible();
            } else {
              const sec = relMount.closest("section");
              if (sec) sec.style.display = "none";
            }
          }
        }
      } catch (e) { console.warn("blog-post:", e); }
    }
    revealVisible();
  }

  /* ---------- contact form ---------- */
  function isValidContact(raw) {
    if (!raw) return { ok: false, isEmail: false };
    if (raw.includes("@")) {
      return { ok: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw), isEmail: true };
    }
    const digits = raw.replace(/\D/g, "");
    return {
      ok: /^[+\d][\d\s().-]{6,}$/.test(raw) && digits.length >= 7 && digits.length <= 15,
      isEmail: false
    };
  }

  const form = $("#contact-form");
  if (form) {
    const note = $("#form-note");
    const params = new URLSearchParams(location.search);
    const qService = params.get("service");
    const qBundle = params.get("bundle");
    if (qService && form.elements.service) {
      const target = qService.trim().toLowerCase();
      const match = Array.from(form.elements.service.options).find(
        o => o.value.toLowerCase() === target || o.text.toLowerCase() === target
      );
      if (match) form.elements.service.value = match.value;
    }
    if (qBundle && form.elements.message && !form.elements.message.value.trim()) {
      form.elements.message.value = "Interested in the " + qBundle.trim() + " package. ";
    }
    function setNote(msg, cls, asHtml) {
      if (!note) return;
      note.className = "form-note" + (cls ? " " + cls : "");
      if (asHtml) note.innerHTML = msg;
      else note.textContent = msg;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const els = form.elements;
      const name = els.name.value.trim();
      const contactRaw = els.contact.value.trim();
      const company = els.company ? els.company.value.trim() : "";
      const budget = els.budget ? els.budget.value.trim() : "";
      const timeline = els.timeline ? els.timeline.value.trim() : "";
      const message = els.message.value.trim();
      const check = isValidContact(contactRaw);

      if (!name) {
        setNote("Please enter your name.", "is-error");
        els.name.focus();
        return;
      }
      if (!check.ok) {
        setNote("Please enter a valid email address or phone number.", "is-error");
        els.contact.focus();
        return;
      }
      if (!message) {
        setNote("Please tell us a little about your project.", "is-error");
        els.message.focus();
        return;
      }

      const meta = [];
      if (company) meta.push("Brand: " + company);
      if (budget) meta.push("Budget: " + budget);
      if (timeline) meta.push("Timeline: " + timeline);
      const fullMessage = meta.length ? meta.join(" | ") + "\n\n" + message : message;

      const data = {
        name,
        email: check.isEmail ? contactRaw : null,
        phone: check.isEmail ? null : contactRaw,
        service: els.service.value,
        message: fullMessage
      };

      const orig = btn.innerHTML;
      btn.disabled = true;
      btn.textContent = "Sending…";
      setNote("");

      const msg = "Hi KnownLabs! I'm " + data.name +
        (company ? " from " + company : "") +
        " (" + contactRaw + "). I'm interested in: " + data.service +
        (budget ? " | Budget: " + budget : "") +
        (timeline ? " | Timeline: " + timeline : "") +
        ". " + message;
      const waHref = KL.waLink(msg);

      try {
        const saved = await KL.submitInquiry(data);
        if (saved) {
          setNote("Thanks " + data.name.split(" ")[0] + "! Your inquiry is in — we'll get back to you soon.", "is-ok");
          form.reset();
        } else {
          window.open(waHref, "_blank", "noopener");
          setNote('Opening WhatsApp with your message — <a href="' + esc(waHref) + '" target="_blank" rel="noopener">click here if it didn\'t open</a>.', "is-ok", true);
        }
      } catch (err) {
        console.warn("submitInquiry failed:", err);
        setNote('Could not submit right now — <a href="' + esc(waHref) + '" target="_blank" rel="noopener">send your inquiry via WhatsApp instead</a>.', "is-error", true);
      } finally {
        btn.disabled = false;
        btn.innerHTML = orig;
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hydrate);
  else hydrate();
})();
