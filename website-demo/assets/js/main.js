/* Builds every page from config.js. You shouldn't need to edit this file. */
(function () {
  "use strict";
  var S = window.SITE || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var list = function (x) { return Array.isArray(x) ? x : []; };
  var slug = function (t) { return String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };
  var page = document.body.getAttribute("data-page") || "home";
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- theme ---------- */
  var THEMES = {
    neon:   { accent: "#ff2e88", accent2: "#2ee6d6", bg: "#07080c", head: "Saira Condensed", headW: "600;700;800", body: "Manrope" },
    police: { accent: "#2f7bff", accent2: "#7cc4ff", bg: "#05080f", head: "Rajdhani",        headW: "600;700",     body: "Barlow" },
    street: { accent: "#e11d2e", accent2: "#f5b301", bg: "#0a0807", head: "Bebas Neue",      headW: "400",         body: "Barlow" },
    luxe:   { accent: "#c9a227", accent2: "#efe2c0", bg: "#0b0a09", head: "Cormorant Garamond", headW: "600;700",  body: "Manrope" },
  };
  var themeName = THEMES[S.theme] ? S.theme : "neon";
  var T = THEMES[themeName];
  var html = document.documentElement;
  html.setAttribute("data-theme", themeName);
  var c = S.colours || {};
  html.style.setProperty("--accent", c.accent || T.accent);
  html.style.setProperty("--accent2", c.accent2 || T.accent2);
  html.style.setProperty("--bg", c.bg || T.bg);
  html.style.setProperty("--head", '"' + T.head + '","Arial Narrow",sans-serif');
  html.style.setProperty("--body", '"' + T.body + '",system-ui,-apple-system,"Segoe UI",sans-serif');
  var fonts = document.createElement("link");
  fonts.rel = "stylesheet";
  fonts.href = "https://fonts.googleapis.com/css2?family=" + T.head.replace(/ /g, "+") + ":wght@" + T.headW +
    "&family=" + T.body.replace(/ /g, "+") + ":wght@400;500;600;700&display=swap";
  document.head.appendChild(fonts);

  /* ---------- title, description, icon ---------- */
  var titles = { home: "", rules: "Rules", updates: "Updates", gallery: "Gallery", team: "Team" };
  document.title = titles[page] ? titles[page] + " | " + (S.name || "") : (S.name || "") + " | FiveM Roleplay";
  var setMeta = function (attr, key, val) {
    var m = $("meta[" + attr + '="' + key + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute(attr, key); document.head.appendChild(m); }
    m.setAttribute("content", val);
  };
  if (S.tagline) { setMeta("name", "description", S.tagline); setMeta("property", "og:description", S.tagline); }
  setMeta("property", "og:title", document.title);
  var icon = document.createElement("link");
  icon.rel = "icon";
  if (S.favicon) icon.href = S.favicon;
  else {
    var ab = (S.shortName || (S.name || "RP").slice(0, 2)).slice(0, 4);
    var fs = ab.length > 2 ? 22 : 30;
    icon.href = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="' +
      (c.accent || T.accent) + '"/><text x="32" y="42" font-family="Arial,sans-serif" font-weight="700" font-size="' + fs + '" fill="#fff" text-anchor="middle">' + esc(ab) + "</text></svg>");
  }
  document.head.appendChild(icon);

  /* ---------- what's switched on ---------- */
  var depts = list(S.departments);
  var hasApps = depts.some(function (d) { return d.apply || d.status || list(d.requirements).length; });
  var on = {
    store: !!S.store,
    staff: list(S.staff).length > 0,
    updates: list(S.updates).length > 0,
    gallery: list(S.gallery).length > 0,
    apps: hasApps,
  };
  on["staff-or-apps"] = on.staff || on.apps;

  /* ---------- header, announcement, footer ---------- */
  var home = page === "home" ? "" : "index.html";
  var links = [
    ["Home", "index.html", "home"],
    ["Jobs", home + "#jobs", ""],
    on.updates && ["Updates", "updates.html", "updates"],
    on.gallery && ["Gallery", "gallery.html", "gallery"],
    on["staff-or-apps"] && ["Team", "team.html", "team"],
    ["Rules", "rules.html", "rules"],
    ["FAQ", home + "#faq", ""],
    on.store && ["Store", S.store, "", true],
  ].filter(Boolean);
  var brand = function () {
    return (S.logo ? '<img src="' + esc(S.logo) + '" alt="' + esc(S.name) + ' logo">'
      : '<span class="mark">' + esc(S.shortName || (S.name || "RP").slice(0, 2)) + "</span>") +
      '<span class="brand-name">' + esc(S.name) + "</span>";
  };
  var ann = S.announcement || {};
  var annKey = "ann:" + (ann.text || "");
  var annShown = false;
  try { annShown = !!ann.text && localStorage.getItem("ann-closed") !== annKey; } catch (e) { annShown = !!ann.text; }
  var top = $("[data-shell-top]");
  if (top) {
    top.outerHTML =
      '<header class="nav' + (page === "home" ? "" : " solid") + '" id="nav">' +
      (annShown ? '<div class="ann"><div class="wrap ann-in">' +
        (ann.link ? '<a href="' + esc(ann.link) + '">' + esc(ann.text) + ' <span aria-hidden="true">&rarr;</span></a>' : "<span>" + esc(ann.text) + "</span>") +
        '<button class="ann-x" data-ann-close aria-label="Close announcement">&times;</button></div></div>' : "") +
      '<div class="wrap nav-in"><a class="brand" href="index.html">' + brand() + "</a>" +
      '<nav class="links" id="links">' + links.map(function (l) {
        return '<a href="' + esc(l[1]) + '"' + (l[2] && l[2] === page ? ' class="on"' : "") + (l[3] ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l[0]) + "</a>";
      }).join("") + "</nav>" +
      '<a class="btn btn-sm" data-discord target="_blank" rel="noopener">Discord</a>' +
      '<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button></div></header>';
  }
  if (annShown) document.body.classList.add("has-ann");
  var annX = $("[data-ann-close]");
  if (annX) annX.addEventListener("click", function () {
    try { localStorage.setItem("ann-closed", annKey); } catch (e) {}
    var a = $(".ann"); if (a) a.remove();
    document.body.classList.remove("has-ann");
  });

  var SOC = {
    discord: ["Discord", '<path d="M8 8.5c2.6-.8 5.4-.8 8 0M7.5 16c2.9 1 6.1 1 9 0"/><path d="M7.5 6.5L6 7c-1.4 2.6-2 5.3-1.8 8.3 1.3 1.1 2.7 1.8 4.3 2.2l.8-1.5M16.5 6.5L18 7c1.4 2.6 2 5.3 1.8 8.3-1.3 1.1-2.7 1.8-4.3 2.2l-.8-1.5"/><circle cx="9.5" cy="12.3" r="1"/><circle cx="14.5" cy="12.3" r="1"/>'],
    tiktok: ["TikTok", '<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 4c.4 2.4 2 4 4.5 4.3"/>'],
    youtube: ["YouTube", '<rect x="3" y="6" width="18" height="12" rx="3.5"/><path d="M10.5 9.5l4 2.5-4 2.5z"/>'],
    twitch: ["Twitch", '<path d="M5 4h15v10l-4 4h-3.5L10 20.5V18H5z"/><path d="M11 8v4M15 8v4"/>'],
    x: ["X", '<path d="M5 5l14 14M19 5L5 19"/>'],
    instagram: ["Instagram", '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".8"/>'],
  };
  var socials = Object.assign({ discord: S.discord }, S.socials || {});
  var foot = $("[data-shell-foot]");
  if (foot) {
    foot.outerHTML = '<footer class="foot"><div class="wrap foot-in"><div><a class="brand" href="index.html">' + brand() + "</a>" +
      '<p class="muted small">' + esc(S.footerNote) + "</p></div>" +
      '<nav class="foot-links">' + links.map(function (l) {
        return '<a href="' + esc(l[1]) + '"' + (l[3] ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l[0]) + "</a>";
      }).join("") + "</nav>" +
      '<div class="socials">' + Object.keys(SOC).filter(function (k) { return socials[k]; }).map(function (k) {
        return '<a href="' + esc(socials[k]) + '" target="_blank" rel="noopener" aria-label="' + SOC[k][0] + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + SOC[k][1] + "</svg></a>";
      }).join("") + "</div></div>" +
      '<div class="wrap small muted copyline">&copy; ' + new Date().getFullYear() + " " + esc(S.name) + "</div></footer>";
  }

  /* ---------- simple fills ---------- */
  $$("[data-name]").forEach(function (el) { el.textContent = S.name || ""; });
  $$("[data-tagline]").forEach(function (el) { el.textContent = S.tagline || ""; });
  $$("[data-discord]").forEach(function (el) { el.href = S.discord || "#"; });
  $$("[data-store]").forEach(function (el) { el.href = S.store || "#"; });
  var connect = (S.connect || "").trim();
  $$("[data-connect]").forEach(function (el) { el.textContent = "connect " + connect; });
  $$("[data-connect-link]").forEach(function (el) { el.href = "fivem://connect/" + connect; });
  Object.keys(on).forEach(function (k) { if (!on[k]) $$('[data-if="' + k + '"]').forEach(function (el) { el.remove(); }); });

  /* ---------- hero ---------- */
  var hero = $("[data-hero]");
  var heroSrc = S._heroSrc || ((window.matchMedia && window.matchMedia("(max-width: 699px)").matches && S.heroImageMobile) || S.heroImage);
  if (hero && heroSrc) hero.style.backgroundImage = "url('" + heroSrc.replace(/'/g, "%27") + "')";
  if (hero && S.heroVideo && !reduced) {
    hero.innerHTML = '<video autoplay muted loop playsinline' + (S.heroImage ? ' poster="' + esc(S.heroImage) + '"' : "") + '><source src="' + esc(S.heroVideo) + '" type="video/mp4"></video>';
    hero.classList.add("has-video");
  }
  var copyBtn = $("[data-copy]");
  if (copyBtn) copyBtn.addEventListener("click", function () {
    var tag = $(".copy-tag", copyBtn);
    var done = function () { tag.textContent = "Copied"; setTimeout(function () { tag.textContent = "Copy"; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText("connect " + connect).then(done, done); else done();
  });

  /* ---------- countdown ---------- */
  var cd = $("[data-countdown]"), cdc = S.countdown || {};
  if (cd && cdc.date) {
    var target = new Date(cdc.date).getTime();
    if (target > Date.now()) {
      $("[data-cd-title]").textContent = cdc.title || "";
      cd.hidden = false;
      var tick = function () {
        var left = Math.max(0, target - Date.now());
        if (!left) { cd.hidden = true; return; }
        var s = Math.floor(left / 1000);
        var v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
        Object.keys(v).forEach(function (k) { $('[data-cd="' + k + '"]').textContent = k === "d" ? v[k] : String(v[k]).padStart(2, "0"); });
        setTimeout(tick, 1000);
      };
      tick();
    }
  }

  /* ---------- icons ---------- */
  var ICON = {
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
    car: '<path d="M5 16l1.5-5.2A2 2 0 0 1 8.4 9.3h7.2a2 2 0 0 1 1.9 1.5L19 16"/><rect x="3" y="15" width="18" height="4" rx="1.5"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/>',
    badge: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13.2L7 21l5-2.5 5 2.5-1.5-7.8"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.5 3.3-5.5 6.5-5.5s5.9 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.6c2.6.2 4.4 2 5 5.4"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    money: '<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.8"/><path d="M6.5 9.5v5M17.5 9.5v5"/>',
    home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',
    gun: '<path d="M3 9h15l2 2v2h-6l-1 2h-3l-1 5H5l1.5-7H3z"/><path d="M18 9V7"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M8 12h2l1-2 2 4 1-2h2"/>',
  };
  var svg = function (n) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[n] || ICON.spark) + "</svg>";
  };
  var fill = function (sel, h) { var el = $(sel); if (el) el.innerHTML = h; };
  var badge = function (st) {
    return st === "open" ? '<span class="pill open">Open</span>' : st === "closed" ? '<span class="pill closed">Closed</span>' : "";
  };

  /* ---------- home sections ---------- */
  fill("[data-features]", list(S.features).map(function (f) {
    return '<article class="feat reveal"><div class="ic">' + svg(f.icon) + "</div><h3>" + esc(f.title) + "</h3><p>" + esc(f.text) + "</p></article>";
  }).join(""));

  fill("[data-departments]", depts.map(function (d) {
    var canApply = d.apply && d.status !== "closed";
    return '<article class="dept reveal" style="--dc:' + esc(d.colour || "var(--accent)") + '"><span class="bar"></span><div class="dept-top"><h3>' + esc(d.name) + "</h3>" + badge(d.status) + "</div><p>" + esc(d.text) + "</p>" +
      (canApply ? '<a class="link" href="' + esc(d.apply) + '" target="_blank" rel="noopener">Apply now <span aria-hidden="true">&rarr;</span></a>' : "") + "</article>";
  }).join(""));

  fill("[data-steps]", list(S.steps).map(function (s, i) {
    return '<li class="step reveal"><span class="num">' + String(i + 1).padStart(2, "0") + "</span><div><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div></li>";
  }).join(""));

  var rules = list(S.rules);
  var preview = [];
  rules.forEach(function (r) { list(r.items).slice(0, 1).forEach(function (it) { preview.push({ cat: r.category, text: it }); }); });
  fill("[data-rule-preview]", preview.slice(0, 5).map(function (p) {
    return '<li class="reveal"><span class="tag">' + esc(p.cat) + "</span>" + esc(p.text) + "</li>";
  }).join(""));

  fill("[data-faq]", list(S.faq).map(function (f) {
    return '<details class="qa reveal"><summary>' + esc(f.q) + '<span class="pm" aria-hidden="true"></span></summary><p>' + esc(f.a) + "</p></details>";
  }).join(""));

  /* ---------- rules page ---------- */
  fill("[data-rule-jump]", rules.map(function (r) { return '<a href="#' + slug(r.category) + '">' + esc(r.category) + "</a>"; }).join(""));
  fill("[data-rules]", rules.map(function (r, ri) {
    return '<section class="rule-block reveal" id="' + slug(r.category) + '"><h2><span class="mono">' + String(ri + 1).padStart(2, "0") + "</span> " + esc(r.category) + "</h2><ol>" +
      list(r.items).map(function (it, ii) { return '<li><span class="rn mono">' + (ri + 1) + "." + (ii + 1) + "</span>" + esc(it) + "</li>"; }).join("") + "</ol></section>";
  }).join(""));

  /* ---------- updates ---------- */
  var ups = list(S.updates);
  var fmtDate = function (d) {
    var t = new Date(d + (String(d).length <= 10 ? "T12:00" : ""));
    return isNaN(t) ? esc(d) : t.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  };
  var upId = function (u) { return slug((u.date || "") + "-" + (u.title || "")); };
  var richText = function (t) {
    return String(t || "").split(/\n\s*\n/).map(function (block) {
      var lines = block.split("\n");
      if (lines.every(function (l) { return /^\s*- /.test(l); }))
        return "<ul>" + lines.map(function (l) { return "<li>" + esc(l.replace(/^\s*- /, "")) + "</li>"; }).join("") + "</ul>";
      return "<p>" + lines.map(esc).join("<br>") + "</p>";
    }).join("");
  };
  var firstPara = function (t) {
    var p = String(t || "").split(/\n\s*\n/)[0].replace(/^\s*- /gm, "").replace(/\n/g, " ");
    return p.length > 140 ? p.slice(0, 137).replace(/\s+\S*$/, "") + "..." : p;
  };
  fill("[data-updates-preview]", ups.slice(0, 3).map(function (u) {
    return '<a class="news reveal" href="updates.html#' + upId(u) + '">' +
      (u.image ? '<div class="news-img" style="background-image:url(\'' + esc(u.image).replace(/'/g, "%27") + '\')"></div>' : '<div class="news-img none"><span>' + esc(u.tag || "News") + "</span></div>") +
      '<div class="news-body"><p class="meta">' + (u.tag ? '<span class="pill">' + esc(u.tag) + "</span>" : "") + fmtDate(u.date) + "</p><h3>" + esc(u.title) + "</h3><p class=\"muted\">" + esc(firstPara(u.text)) + "</p></div></a>";
  }).join(""));
  var tags = ups.map(function (u) { return u.tag; }).filter(function (t, i, a) { return t && a.indexOf(t) === i; });
  var filterNav = $("[data-update-filter]");
  if (filterNav) {
    if (tags.length > 1) {
      filterNav.innerHTML = '<a href="#" class="on" data-tag="">All</a>' + tags.map(function (t) { return '<a href="#" data-tag="' + esc(t) + '">' + esc(t) + "</a>"; }).join("");
      filterNav.addEventListener("click", function (e) {
        var a = e.target.closest("a[data-tag]"); if (!a) return;
        e.preventDefault();
        $$("a", filterNav).forEach(function (x) { x.classList.toggle("on", x === a); });
        var t = a.getAttribute("data-tag");
        $$(".post").forEach(function (p) { p.hidden = !!t && p.getAttribute("data-tag") !== t; });
      });
    } else filterNav.remove();
  }
  fill("[data-updates]", ups.map(function (u) {
    return '<article class="post reveal" id="' + upId(u) + '" data-tag="' + esc(u.tag || "") + '">' +
      '<p class="meta">' + (u.tag ? '<span class="pill">' + esc(u.tag) + "</span>" : "") + fmtDate(u.date) + "</p>" +
      "<h2>" + esc(u.title) + "</h2>" +
      (u.image ? '<img src="' + esc(u.image) + '" alt="" loading="lazy">' : "") +
      '<div class="post-text">' + richText(u.text) + "</div></article>";
  }).join(""));

  /* ---------- gallery + lightbox ---------- */
  var gal = list(S.gallery);
  var thumb = function (g, i) {
    return '<button class="shot reveal" data-shot="' + i + '" aria-label="View picture: ' + esc(g.caption || "screenshot") + '">' +
      '<img src="' + esc(g.src) + '" alt="' + esc(g.caption || "") + '" loading="lazy">' +
      (g.caption ? "<span>" + esc(g.caption) + "</span>" : "") + "</button>";
  };
  fill("[data-gallery-preview]", gal.slice(0, 6).map(thumb).join(""));
  fill("[data-gallery]", gal.map(thumb).join(""));
  var lb = $("[data-lightbox]"), lbIdx = 0;
  var lbShow = function (i) {
    lbIdx = (i + gal.length) % gal.length;
    var g = gal[lbIdx];
    $("[data-lb-img]").src = g.src;
    $("[data-lb-img]").alt = g.caption || "";
    $("[data-lb-cap]").textContent = (g.caption ? g.caption + "  ·  " : "") + (lbIdx + 1) + " / " + gal.length;
  };
  var lbOpen = function (i) { if (!lb || !gal.length) return; lbShow(i); lb.hidden = false; document.body.classList.add("lb-open"); $("[data-lb-close]").focus(); };
  var lbClose = function () { if (!lb) return; lb.hidden = true; document.body.classList.remove("lb-open"); };
  document.addEventListener("click", function (e) {
    var s = e.target.closest("[data-shot]");
    if (s) { lbOpen(+s.getAttribute("data-shot")); return; }
    if (!lb || lb.hidden) return;
    if (e.target.closest("[data-lb-prev]")) lbShow(lbIdx - 1);
    else if (e.target.closest("[data-lb-next]")) lbShow(lbIdx + 1);
    else if (e.target.closest("[data-lb-close]") || e.target === lb) lbClose();
  });
  document.addEventListener("keydown", function (e) {
    if (!lb || lb.hidden) return;
    if (e.key === "Escape") lbClose();
    else if (e.key === "ArrowLeft") lbShow(lbIdx - 1);
    else if (e.key === "ArrowRight") lbShow(lbIdx + 1);
  });
  if (lb) {
    var tx = null;
    lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx; tx = null;
      if (Math.abs(dx) > 40) lbShow(lbIdx + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- team + applications ---------- */
  fill("[data-staff]", list(S.staff).map(function (p) {
    var av = p.avatar ? '<img src="' + esc(p.avatar) + '" alt="">' : "<span>" + esc((p.name || "?").charAt(0)) + "</span>";
    return '<article class="person reveal"><div class="av">' + av + "</div><h3>" + esc(p.name) + '</h3><p class="role">' + esc(p.role) + "</p>" +
      (p.about ? '<p class="muted small">' + esc(p.about) + "</p>" : "") + "</article>";
  }).join(""));
  fill("[data-apps]", depts.filter(function (d) { return d.apply || d.status || list(d.requirements).length; }).map(function (d) {
    var closed = d.status === "closed";
    return '<article class="app reveal" style="--dc:' + esc(d.colour || "var(--accent)") + '"><div class="dept-top"><h3>' + esc(d.name) + "</h3>" + badge(d.status) + "</div>" +
      '<p class="muted">' + esc(d.text) + "</p>" +
      (list(d.requirements).length ? '<ul class="reqs">' + list(d.requirements).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" : "") +
      (closed ? '<span class="btn btn-ghost btn-sm is-off">Applications closed</span>'
        : d.apply ? '<a class="btn btn-sm" href="' + esc(d.apply) + '" target="_blank" rel="noopener">Apply now</a>' : "") + "</article>";
  }).join(""));

  /* ---------- live server status ---------- */
  var statusEl = $("[data-status]");
  var row = $("[data-status-row]");
  var srv = $("[data-server]");
  var dcCard = $("[data-dc]");
  var shown = 0;
  var hideRowIfEmpty = function () { if (row && !shown) row.remove(); };
  if (S.serverCode) {
    if (srv) { srv.hidden = false; shown++; }
    var max = S.maxPlayers || 0;
    var setState = function (online, count, max2, players) {
      if (!srv) return;
      var st = $("[data-sv-state]");
      st.textContent = online ? "Online" : "Offline";
      st.className = "state " + (online ? "is-on" : "is-off");
      $("[data-sv-count]").textContent = count;
      $("[data-sv-max]").textContent = max2 || "?";
      $("[data-sv-meter]").style.width = max2 ? Math.min(100, Math.round(count / max2 * 100)) + "%" : "0";
      var ul = $("[data-sv-players]");
      if (S.showPlayerNames !== false && players && players.length) {
        var names = players.map(function (p) { return p.name; }).filter(Boolean).sort(function (a, b) { return a.localeCompare(b); });
        ul.innerHTML = names.slice(0, 30).map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") +
          (names.length > 30 ? '<li class="more">+' + (names.length - 30) + " more</li>" : "");
      } else ul.innerHTML = "";
    };
    // The cfx.re server list can't be read straight from a browser (no CORS), so this goes
    // through a small free relay that returns the same data. Change STATUS_API if you host your own.
    var STATUS_API = S.statusApi || "https://status.dmodz.com/server/";
    fetch(STATUS_API + encodeURIComponent(String(S.serverCode).replace(/^.*cfx\.re\/join\//i, "").trim()))
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) {
        var d = j && j.Data;
        if (!d) throw 0;
        var count = d.clients || 0, m = d.sv_maxclients || max;
        setState(true, count, m, d.players);
        if (statusEl) statusEl.textContent = count + " / " + (m || "?") + " players online";
        document.body.classList.add("live");
      })
      .catch(function () {
        setState(false, 0, max, []);
        if (statusEl) statusEl.textContent = "Server offline";
        document.body.classList.add("offline");
      });
  }
  var inviteCode = (String(S.discord || "").match(/(?:discord\.gg|discord(?:app)?\.com\/invite)\/([A-Za-z0-9-]+)/) || [])[1];
  if (dcCard && S.discordCard !== false && inviteCode && inviteCode !== "your-invite") {
    dcCard.hidden = false; shown++;
    fetch("https://discord.com/api/v10/invites/" + inviteCode + "?with_counts=true")
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) {
        var n = function (x) { return Number(x || 0).toLocaleString("en-GB"); };
        $("[data-dc-members]").textContent = n(j.approximate_member_count);
        $("[data-dc-online]").textContent = n(j.approximate_presence_count);
        if (j.guild && j.guild.name) $("[data-dc-name]").textContent = j.guild.name;
      })
      .catch(function () { dcCard.remove(); shown--; hideRowIfEmpty(); });
  }
  hideRowIfEmpty();

  /* ---------- nav behaviour ---------- */
  var nav = $("#nav");
  var onScroll = function () { if (nav) nav.classList.toggle("scrolled", window.scrollY > 24); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var burger = $("#burger");
  if (burger) burger.addEventListener("click", function () {
    var open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("#links a").forEach(function (a) { a.addEventListener("click", function () { document.body.classList.remove("menu-open"); }); });

  /* ---------- reveal on scroll ---------- */
  var items = $$(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 60 + "ms"; io.observe(el); });
  } else items.forEach(function (el) { el.classList.add("in"); });

  /* jump to #hash after content is built (updates page links) */
  if (location.hash.length > 1) {
    var tgt = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (tgt) setTimeout(function () { tgt.scrollIntoView(); tgt.classList.add("in"); }, 60);
  }
})();
