(function () {
  "use strict";
  var CFG = window.SITE_CONFIG, LANG = (function () { try { var l = localStorage.getItem("lang"); return window.I18N[l] ? l : "uz"; } catch (e) { return "uz"; } })();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- ikonalar (inline SVG, tashqi resurssiz) ---------- */
  var P = {
    telegram: '<path d="M21.5 3.5 2.8 10.7c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3-15.1c.3-1.2-.4-1.8-1.3-1.6z"/><path d="m8 13.5 9.5-6"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>', cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    up: '<path d="m6 15 6-6 6 6"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    zoom: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/>',
    code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>', brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4a3 3 0 0 0-3 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>', palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.6-2.5H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="11" cy="7.5" r="1"/><circle cx="16" cy="8.5" r="1"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>', file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    check: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 3 3 5-6"/>', pill: '<rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-40 12 12)"/><path d="m9 9 6 6"/>',
    box: '<path d="m3 7 9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>', db: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>', card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
    heart: '<path d="M12 21s-7-4.5-9.2-8.5A5.5 5.5 0 0 1 12 6.5a5.5 5.5 0 0 1 9.2 6C19 16.5 12 21 12 21z"/><path d="M7.5 12h2.2l1.3-2.5 2 5 1.3-2.5h2.2"/>',
    bag: '<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'
  };
  function svg(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (P[n] || "") + "</svg>"; }
  function icons(root) { $$("i[data-icon]", root).forEach(function (i) { i.outerHTML = svg(i.dataset.icon); }); }

  /* ---------- i18n ---------- */
  function get(o, path) { return path.split(".").reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function t(k) { return get(window.I18N[LANG], k) || get(window.I18N.uz, k) || ""; }
  function applyI18n() {
    document.documentElement.lang = LANG;
    $$("[data-i18n]").forEach(function (e) { e.textContent = t(e.dataset.i18n); });
    $$("[data-i18n-aria]").forEach(function (e) { e.setAttribute("aria-label", t(e.dataset.i18nAria)); });
    $$("[data-cfg]").forEach(function (e) { e.textContent = get(CFG, e.dataset.cfg); });
    document.title = t("meta.title"); $("#langCur").textContent = LANG.toUpperCase();
    $$("[data-lang]").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === LANG); });
    render(); typing(); ticker(); termStart();
  }

  /* ---------- konfiguratsiyadan havolalarni qo'llash ---------- */
  function applyLinks() {
    $$("[data-social]").forEach(function (a) {
      var c = CFG[a.dataset.social]; if (!c) return;
      a.href = c.href;
      if (/^https?:/.test(c.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    });
  }

  /* ---------- render ---------- */
  var cur = null;
  function render() {
    var d = window.I18N[LANG] || window.I18N.uz;
    $("#aboutCards").innerHTML = d.about.cards.map(function (c) { return '<article class="card"><div class="ico">' + svg(c.icon) + "</div><h3>" + c.t + "</h3><p>" + c.d + "</p></article>"; }).join("");
    $("#skillsGrid").innerHTML = d.skills.groups.map(function (g) { return '<article class="card"><div class="ico">' + svg(g.icon) + "</div><h3>" + g.t + '</h3><div class="tags">' + g.items.map(function (i) { return '<span class="tag">' + i + "</span>"; }).join("") + "</div></article>"; }).join("");
    var cols = [["#14c3d3", "#10b981"], ["#ec4899", "#f59e0b"], ["#3b82f6", "#8b5cf6"], ["#06b6d4", "#3b82f6"], ["#8b5cf6", "#ec4899"], ["#0ea5e9", "#6366f1"], ["#a855f7", "#3b82f6"], ["#22d3ee", "#8b5cf6"]];
    $("#projectsGrid").innerHTML = d.projects.items.map(function (p, i) {
      var c = cols[i % cols.length];
      var actions = '<div class="proj-actions">' +
        (p.demo ? '<a class="btn primary sm" href="' + p.demo + '" target="_blank" rel="noopener noreferrer">' + (d.projects.live || "Live Demo") + svg("arrow") + "</a>" : "") +
        '<button class="btn ghost sm" data-project="' + p.id + '">' + d.projects.more + "</button></div>";
      return '<article class="card' + (p.demo ? ' card-live' : '') + '"><div class="preview" style="--c1:' + c[0] + ";--c2:" + c[1] + '">' + svg(p.icon) + '</div><span class="status-b s-' + p.s.replace(/\s/g, "") + '">' + p.s + "</span><h3>" + p.t + "</h3><p>" + p.d + '</p><div class="tags">' + p.tech.map(function (x) { return '<span class="tag">' + x + "</span>"; }).join("") + "</div>" + actions + "</article>";
    }).join("");
    $("#aboutFacts").innerHTML = d.about.facts.map(function (f) { return "<div><dt>" + f.k + "</dt><dd>" + f.v + "</dd></div>"; }).join("");
    $("#timeline").innerHTML = d.education.steps.map(function (s) { return '<li><div class="card"><small>' + s.d + "</small><h3>" + s.t + "</h3></div></li>"; }).join("");
    $("#servicesGrid").innerHTML = d.services.items.map(function (s) { return '<article class="card"><div class="ico">' + svg(s.icon) + "</div><h3>" + s.t + "</h3></article>"; }).join("");
    var chip = function (x) { return '<div class="tech" style="--c:' + x.c + '"><span class="tl' + (x.d ? " dk" : "") + '">' + x.l + "</span><strong>" + x.n + "</strong></div>"; };
    $("#track").innerHTML = window.TECH.concat(window.TECH).map(chip).join("");
    $("#stackGrid").innerHTML = window.TECH.map(chip).join("");
    $$(".card").forEach(function (c) { c.addEventListener("pointermove", function (e) { var r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }); });
    $$("[data-project]").forEach(function (b) { b.addEventListener("click", function () { openProject(b.dataset.project, b); }); });
  }

  /* ---------- yozuv effekti ---------- */
  var tmr;
  function typing() {
    clearTimeout(tmr);
    var roles = t("hero.roles"), el = $("#typed"), i = 0, j = 0, del = false;
    if (reduce) { el.textContent = roles.join(" · "); return; }
    (function tick() {
      var w = roles[i];
      el.textContent = w.slice(0, j);
      if (!del && j === w.length) { del = true; return (tmr = setTimeout(tick, 1400)); }
      if (del && j === 0) { del = false; i = (i + 1) % roles.length; }
      j += del ? -1 : 1;
      tmr = setTimeout(tick, del ? 40 : 85);
    })();
  }

  /* ---------- modal ---------- */
  var lastFocus;
  function openOverlay(el, from) {
    lastFocus = from || document.activeElement; el.hidden = false; el.setAttribute("aria-hidden", "false");
    requestAnimationFrame(function () { el.classList.add("open"); var b = $("[data-close].icon-btn", el); b && b.focus(); });
    document.body.style.overflow = "hidden";
  }
  function closeOverlays() {
    $$(".modal.open,.lightbox.open").forEach(function (el) { el.classList.remove("open"); setTimeout(function () { el.hidden = true; el.setAttribute("aria-hidden", "true"); }, 300); });
    document.body.style.overflow = ""; lastFocus && lastFocus.focus && lastFocus.focus();
  }
  function openProject(id, from) {
    var d = window.I18N[LANG], p = d.projects.items.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    var demoBtn = p.demo ? '<div style="margin-top:18px"><a class="btn primary" href="' + p.demo + '" target="_blank" rel="noopener noreferrer">' + (d.projects.live || "Live Demo") + svg("arrow") + "</a></div>" : "";
    $("#mBody").innerHTML = '<div class="preview" style="--c1:' + (p.demo ? "#14c3d3" : "#3b82f6") + ';--c2:' + (p.demo ? "#10b981" : "#8b5cf6") + '">' + svg(p.icon) + '</div><span class="status-b s-' + p.s.replace(/\s/g, "") + '">' + p.s + '</span><h3 id="mTitle">' + p.t + "</h3><p class=\"muted\">" + p.long + "</p><h4>// " + d.projects.stack + '</h4><div class="tags">' + p.tech.map(function (x) { return '<span class="tag">' + x + "</span>"; }).join("") + "</div>" + demoBtn;
    openOverlay($("#modal"), from);
  }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeOverlays(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeOverlays(); });
  $("#zoomAbout").addEventListener("click", function (e) { var im = $("img", e.currentTarget); $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; openOverlay($("#lightbox"), e.currentTarget); });
  $("#lightbox").addEventListener("click", function (e) { if (e.target.id !== "lbImg") closeOverlays(); });

  /* ---------- tema ---------- */
  $("#theme").addEventListener("click", function () {
    var n = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = n;
    try { localStorage.setItem("theme", n); } catch (e) {}
  });

  /* ---------- menyu va aktiv bo'lim ---------- */
  var burger = $("#burger"), menu = $("#menu");
  burger.addEventListener("click", function () { var o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }); });
  var links = $$("a", menu), ids = links.map(function (a) { return a.getAttribute("href").slice(1); });
  function spy() {
    var y = window.scrollY + 140, cur = ids[0];
    ids.forEach(function (id) { var s = document.getElementById(id); if (s && s.offsetTop <= y) cur = id; });
    if (cur === "stack") cur = "skills";
    links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + cur); });
    $("#toTop").classList.toggle("show", window.scrollY > 600);
  }
  window.addEventListener("scroll", spy, { passive: true });
  $("#toTop").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

  /* ---------- scroll reveal ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: .08 });
    $$(".reveal").forEach(function (e) { io.observe(e); });
  } else $$(".reveal").forEach(function (e) { e.classList.add("in"); });

  /* ---------- nusxalash va toast ---------- */
  var toastT;
  function toast(m) { var el = $("#toast"); el.textContent = m; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove("show"); }, 2200); }
  $$("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = b.dataset.copy === "phone" ? "+998942661379" : CFG.email.address;
      var done = function () { toast(t("contact.copied") + ": " + v); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(v).then(done, function () { fallback(v, done); }); else fallback(v, done);
    });
  });
  function fallback(v, cb) { var a = document.createElement("textarea"); a.value = v; a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); cb(); } catch (e) {} a.remove(); }

  /* ---------- forma: mailto fallback (yolg'on "yuborildi" demaydi) ---------- */
  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, n = f.name.value.trim(), m = f.email.value.trim(), g = f.msg.value.trim(), st = $("#formStatus");
    if (!n || !g || !/^\S+@\S+\.\S+$/.test(m)) { st.className = "status err"; st.textContent = t("contact.fill"); return; }
    var body = g + "\n\n— " + n + " (" + m + ")", a = document.createElement("a");
    a.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(CFG.email.address) + "&su=" + encodeURIComponent("Portfolio: " + n) + "&body=" + encodeURIComponent(body);
    a.target = "_blank"; a.rel = "noopener noreferrer"; document.body.appendChild(a); a.click(); a.remove();
    st.className = "status"; st.textContent = t("contact.opened");
  });

  /* ---------- parallax portret ---------- */
  var hv = $(".hero-visual"), pt = $("#portrait");
  if (!reduce && window.matchMedia("(hover:hover)").matches) {
    hv.addEventListener("pointermove", function (e) { var r = hv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; pt.style.transform = "translate(" + x * 12 + "px," + y * 12 + "px) rotateY(" + x * 6 + "deg)"; });
    hv.addEventListener("pointerleave", function () { pt.style.transform = ""; });
  }

  /* ---------- zarrachalar (yengil canvas) ---------- */
  (function () {
    var cv = $("#particles"), cx = cv.getContext("2d"), w, h, ps = [], raf;
    if (reduce || window.innerWidth < 620) { cv.style.display = "none"; return; }
    function size() { w = cv.width = innerWidth; h = cv.height = innerHeight; ps = []; var n = Math.min(60, Math.floor(w * h / 26000)); for (var i = 0; i < n; i++) ps.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.6 + .6 }); }
    function draw() {
      cx.clearRect(0, 0, w, h);
      var light = document.documentElement.dataset.theme === "light", col = light ? "59,130,246" : "125,180,255";
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i]; p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
        cx.fillStyle = "rgba(" + col + ",.55)"; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
        for (var j = i + 1; j < ps.length; j++) { var q = ps[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy; if (d < 11000) { cx.strokeStyle = "rgba(" + col + "," + (.16 * (1 - d / 11000)) + ")"; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke(); } }
      }
      raf = requestAnimationFrame(draw);
    }
    document.addEventListener("visibilitychange", function () { if (document.hidden) cancelAnimationFrame(raf); else draw(); });
    addEventListener("resize", size); size(); draw();
  })();

  /* ---------- ticker ---------- */
  function ticker() { var a = t("ticker"), h = a.map(function (x) { return "<span>" + x + "</span><em>///</em>"; }).join(""); $("#tick").innerHTML = h + h + h + h; }

  /* ---------- interaktiv terminal ---------- */
  var out = $("#termOut"), inp = $("#termIn");
  function line(txt, cls) { var p = document.createElement("p"); p.textContent = txt; if (cls) p.className = cls; out.appendChild(p); out.scrollTop = out.scrollHeight; }
  function termStart() { out.innerHTML = ""; line(t("term.welcome"), "dim"); }
  function run(c) {
    var d = window.I18N[LANG]; line("$ " + c, "cmd"); c = c.toLowerCase();
    if (c === "help") line(t("term.help"));
    else if (c === "whoami") line(t("term.whoami"));
    else if (c === "about") d.term.about.forEach(function (x) { line(x); });
    else if (c === "skills") d.skills.groups.forEach(function (g) { line("> " + g.t + ": " + g.items.slice(0, 3).join(", ")); });
    else if (c === "projects") d.projects.items.forEach(function (p) { line("> " + p.t + " [" + p.s + "]"); });
    else if (c === "contact") { line("> Telegram: " + CFG.telegram.display); line("> Instagram: " + CFG.instagram.display); line("> Email: " + CFG.email.display); line("> " + CFG.phone.display); }
    else if (c === "clear") termStart();
    else if (c) line(t("term.unk"), "err");
  }
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { run(inp.value.trim()); inp.value = ""; } });
  $("#term").addEventListener("click", function () { inp.focus({ preventScroll: true }); });
  document.addEventListener("keydown", function (e) { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); $("#terminal").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); inp.focus({ preventScroll: true }); } });

  /* ---------- til menyusi ---------- */
  var lg = $("#lang"), lb = $("#langBtn");
  lb.addEventListener("click", function (e) { e.stopPropagation(); lb.setAttribute("aria-expanded", lg.classList.toggle("open")); });
  document.addEventListener("click", function () { lg.classList.remove("open"); lb.setAttribute("aria-expanded", "false"); });
  $$("[data-lang]").forEach(function (b) { b.addEventListener("click", function () { LANG = b.dataset.lang; try { localStorage.setItem("lang", LANG); } catch (e) {} applyI18n(); }); });

  /* ---------- kursor effekti ---------- */
  if (!reduce && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    var mk = function (c) { var e = document.createElement("div"); e.className = c; e.setAttribute("aria-hidden", "true"); document.body.appendChild(e); return e; };
    var dot = mk("cur-dot"), ring = mk("cur-ring"), glow = mk("cur-glow"), mx = 0, my = 0, rx = 0, ry = 0, shown = false;
    document.body.classList.add("cc");
    addEventListener("pointermove", function (e) {
      mx = e.clientX; my = e.clientY;
      if (!shown) { shown = true; rx = mx; ry = my; dot.style.opacity = ring.style.opacity = glow.style.opacity = 1; }
      dot.style.transform = "translate(" + mx + "px," + my + "px)";
      ring.classList.toggle("big", !!(e.target.closest && e.target.closest("a,button,.card,.tech,.c-card,input,textarea,label")));
    });
    document.addEventListener("mouseleave", function () { shown = false; dot.style.opacity = ring.style.opacity = glow.style.opacity = 0; });
    (function loop() { rx += (mx - rx) * .17; ry += (my - ry) * .17; ring.style.transform = "translate(" + rx + "px," + ry + "px)"; glow.style.transform = "translate(" + rx + "px," + ry + "px)"; requestAnimationFrame(loop); })();
  }

  /* ---------- start ---------- */
  $("#year").textContent = new Date().getFullYear();
  icons(document); applyI18n(); applyLinks(); spy();
})();
