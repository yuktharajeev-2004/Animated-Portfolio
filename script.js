/* ---- EDIT THIS BLOCK: replace the placeholders with your real details ---- */
var CONFIG = {
  name: "Yuktha Rajeev",
  photo: "Yuktha Rajeev.png", /* paste a data: image URI here, or ask Claude to embed your photo */
  email: "yuktharajeev2004@gmail.com",
  github: "https://github.com/yuktharajeev-2004",
  linkedin: "https://www.linkedin.com/in/yuktha-rajeev-1993ba41b",
  naukri: "https://www.naukri.com/mnjuser/profile?id=&altresid",
  indeed: "https://profile.indeed.com/?hl=en_IN&co=IN&from=gnav-homepage",
  projects: {
    proj1: "https://github.com/yuktharajeev-2004/VoltSense-EV-Battery-Health-Monitor",
    proj2: "https://github.com/yuktharajeev-2004/Weather-Prediction-Python",
    proj3: "https://github.com/yuktharajeev-2004/Futuresta-Internship-And-Workshop-Management-System",
    proj4: "https://github.com/your-username/mentora"
  }
};

var SKILLS = [
  { t: "Programming Languages", i: "M8 6l-6 6 6 6M16 6l6 6-6 6", c: ["Python"] },
  { t: "Querying & Databases", i: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6", c: ["MySQL", "SQL"] },
  { t: "Data Visualization", i: "M4 20V10M10 20V4M16 20v-7M22 20H2", c: ["Tableau", "Power BI"] },
  { t: "Machine Learning", i: "M12 3a3 3 0 0 0-3 3 3 3 0 0 0-3 3 3 3 0 0 0 1 5 3 3 0 0 0 5 3V3zM12 3a3 3 0 0 1 3 3 3 3 0 0 1 3 3 3 3 0 0 1-1 5 3 3 0 0 1-5 3", c: ["Machine Learning"] },
  { t: "Web Development", i: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01", c: ["Flask", "HTML", "CSS"] },
  { t: "Development Tools & Design", i: "M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.8 5.5 21l2-7.5L2 9h7z", c: ["GitHub", "Canva"] },
  { t: "Microsoft Office", i: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7", c: ["Excel", "Word", "PowerPoint"] },
  { t: "Generative AI", i: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18", c: ["ChatGPT", "Gemini"] },
  { t: "Other Tools", i: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z", c: ["Jupyter Notebook", "VS Code"] }
];

(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canHover = window.matchMedia("(hover: hover)").matches;

  /* bind config */
  $$('[data-bind="name"]').forEach(function (n) { n.textContent = CONFIG.name; });
  $("#mono").textContent = CONFIG.name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0].toUpperCase(); }).join("") || "DA";
  $("#yr").textContent = new Date().getFullYear();
  $$("[data-link]").forEach(function (a) { a.href = CONFIG.projects[a.getAttribute("data-link")] || CONFIG.github; });

  /* headline: word-by-word entrance */
  var h = $("#headline"), wi = 0;
  (function split(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (p) {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
          var s = document.createElement("span"); s.className = "w"; s.style.setProperty("--i", wi++); s.textContent = p; s.setAttribute("aria-hidden", "true"); frag.appendChild(s);
        });
        node.replaceChild(frag, n);
      } else if (n.nodeType === 1) { split(n); }
    });
  })(h);
  $$(".grad .w", h).forEach(function (w) { w.style.display = "inline-block"; });

  /* typed roles */
  var roles = ["Aspiring Data Analyst", "Python & SQL problem solver", "Tableau & Power BI storyteller", "Fresher ready to contribute"];
  var tEl = $("#typed");
  if (!reduce) {
    var ri = 0, ci = roles[0].length, del = true;
    (function tick() {
      var cur = roles[ri], delay = del ? 38 : 70;
      if (del) { ci--; if (ci <= 0) { del = false; ri = (ri + 1) % roles.length; ci = 0; delay = 350; } }
      else { ci++; if (ci >= roles[ri].length) { del = true; delay = 1900; } }
      tEl.textContent = roles[ri].slice(0, Math.max(ci, 0));
      setTimeout(tick, delay);
    })();
    ci = roles[0].length; del = true;
  }

  /* count-up stats */
  $$("[data-count]").forEach(function (el) {
    var to = +el.getAttribute("data-count"), suf = el.getAttribute("data-suffix") || "";
    if (reduce) { el.textContent = to + suf; return; }
    var t0 = null;
    setTimeout(function () {
      requestAnimationFrame(function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / 1600), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(to * e) + (p === 1 ? suf : "");
        if (p < 1) requestAnimationFrame(step);
      });
    }, 1500);
  });

  /* live records ticker */
  var rec = 12400, recEl = $("#rec");


  /* tool ticker */
  var tools = ["Python", "SQL", "MySQL", "Tableau", "Power BI", "Excel", "Machine Learning", "Flask", "GitHub", "ChatGPT", "Gemini", "Canva", "HTML & CSS", "PowerPoint"];
  var run = tools.map(function (t) { return "<span>" + t + "</span>"; }).join("");
  $("#track").innerHTML = run + run;

  /* skills */
  $("#skillGrid").innerHTML = SKILLS.map(function (s, i) {
    return '<div class="skill spot pre" style="--d:' + ((i % 3) * 0.1) + 's"><div class="skill-top"><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + s.i + '"/></svg></span><h3>' + s.t + '</h3></div><div class="chips">' +
      s.c.map(function (c, j) { return '<span class="chip" style="--c:' + j + '">' + c + '</span>'; }).join("") + '</div></div>';
  }).join("");

  /* contact */
  var mailA = $("#mailAddr");
  mailA.textContent = CONFIG.email; mailA.href = "mailto:" + CONFIG.email;
  var strip = function (u) { return u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""); };
  var tiles = [
    ["GitHub", "Code and projects", CONFIG.github, "M8 6l-6 6 6 6M16 6l6 6-6 6"],
    ["LinkedIn", "Professional profile", CONFIG.linkedin, "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"],
    ["Naukri", "Resume and job profile", CONFIG.naukri, "M3 8h18v12H3zM8 8V5h8v3M3 14h18"],
    ["Indeed", "Resume and job search", CONFIG.indeed, "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3"]
  ];
  $("#tiles").innerHTML = tiles.map(function (t) {
    return '<a class="tile spot" href="' + t[2] + '" target="_blank" rel="noopener"><span class="go" aria-hidden="true">&#8599;</span><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + t[3] + '"/></svg></span><b>' + t[0] + '</b><small>' + t[1] + '</small><span class="h">' + strip(t[2]) + '</span></a>';
  }).join("");
  $("#mailCopy").addEventListener("click", function () {
    var b = this, old = b.textContent;
    var done = function (ok) { b.textContent = ok ? "Copied" : "Select the address"; setTimeout(function () { b.textContent = old; }, 1500); };
    try { navigator.clipboard.writeText(CONFIG.email).then(function () { done(true); }, function () { done(false); }); } catch (e) { done(false); }
  });

  /* theme */
  var themeBtn = $("#theme"), mq = window.matchMedia("(prefers-color-scheme: dark)");
  function isDark() { var t = root.getAttribute("data-theme"); return t ? t === "dark" : mq.matches; }
  function label() { themeBtn.textContent = isDark() ? "Light mode" : "Dark mode"; }
  try { var saved = localStorage.getItem("pf-theme"); if (saved) root.setAttribute("data-theme", saved); } catch (e) {}
  label();
  themeBtn.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("pf-theme", next); } catch (e) {}
    label(); readNode();
  });

  /* scroll reveal */
  var items = $$(".pre");
  if (!("IntersectionObserver" in window) || reduce) { items.forEach(function (el) { el.classList.add("in"); }); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
    setTimeout(function () { items.forEach(function (el) { el.classList.add("in"); }); }, 8000);
  }

  /* pointer effects: cursor glow, spotlight, tilt, magnetic buttons */
  if (canHover && !reduce) {
    var glow = $("#cursor"), gx = 0, gy = 0, raf = 0;
    window.addEventListener("pointermove", function (e) {
      gx = e.clientX; gy = e.clientY; mouse.x = gx; mouse.y = gy;
      glow.classList.add("on");
      if (!raf) raf = requestAnimationFrame(function () { glow.style.transform = "translate(" + gx + "px," + gy + "px)"; raf = 0; });
    }, { passive: true });
    document.addEventListener("pointerleave", function () { glow.classList.remove("on"); mouse.x = mouse.y = -9999; });
    $$(".spot").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
    function tilt(el, target, max) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        target.style.setProperty("--ry", (px * max).toFixed(2) + "deg"); target.style.setProperty("--rx", (-py * max).toFixed(2) + "deg");
      });
      el.addEventListener("pointerleave", function () { target.style.setProperty("--ry", "0deg"); target.style.setProperty("--rx", "0deg"); });
    }
  }

  /* particle network */
  var cv = $("#net"), cx = cv.getContext("2d"), mouse = { x: -9999, y: -9999 }, nodes = [], dpr = Math.min(window.devicePixelRatio || 1, 2), nodeRGB = "34,211,238", vw = 0, vh = 0;
  function readNode() { var v = getComputedStyle(root).getPropertyValue("--node").trim(); if (v) nodeRGB = v; }
  readNode();
  mq.addEventListener && mq.addEventListener("change", readNode);
  function resize() {
    vw = window.innerWidth; vh = window.innerHeight;
    cv.width = vw * dpr; cv.height = vh * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.max(22, Math.min(80, Math.round(vw * vh / 17000)));
    nodes = [];
    for (var i = 0; i < n; i++) nodes.push({ x: Math.random() * vw, y: Math.random() * vh, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: 1 + Math.random() * 1.6 });
  }
  function draw(move) {
    cx.clearRect(0, 0, vw, vh);
    for (var i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      if (move) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < -10) a.x = vw + 10; if (a.x > vw + 10) a.x = -10; if (a.y < -10) a.y = vh + 10; if (a.y > vh + 10) a.y = -10;
        var mdx = a.x - mouse.x, mdy = a.y - mouse.y, md = mdx * mdx + mdy * mdy;
        if (md < 14000) { var f = (1 - md / 14000) * .6; a.x += mdx * f * .03; a.y += mdy * f * .03; }
      }
      cx.fillStyle = "rgba(" + nodeRGB + ",.32)"; cx.beginPath(); cx.arc(a.x, a.y, a.r, 0, 6.2832); cx.fill();
      for (var j = i + 1; j < nodes.length; j++) {
        var b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
        if (d < 16900) { cx.strokeStyle = "rgba(" + nodeRGB + "," + ((1 - d / 16900) * .11).toFixed(3) + ")"; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      }
      var ex = a.x - mouse.x, ey = a.y - mouse.y, ed = ex * ex + ey * ey;
      if (ed < 32400) { cx.strokeStyle = "rgba(" + nodeRGB + "," + ((1 - ed / 32400) * .22).toFixed(3) + ")"; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(mouse.x, mouse.y); cx.stroke(); }
    }
  }
  resize(); draw(false);
  var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { resize(); draw(false); }, 150); });
  if (!reduce) {
    var running = true;
    document.addEventListener("visibilitychange", function () { running = !document.hidden; if (running) loop(); });
    (function loop() { if (!running) return; draw(true); requestAnimationFrame(loop); window.loop = loop; })();
  }

  /* photo + extra motion */
  var iniEl = $("#initials"); if (iniEl) iniEl.textContent = $("#mono").textContent;
  if (CONFIG.photo) { $("#photoBox").innerHTML = '<img alt="Portrait of ' + CONFIG.name + '" src="' + CONFIG.photo + '">'; }
  if (canHover && !reduce) {
    var stg = $("#stage"), por = $(".portrait");
    stg.addEventListener("pointermove", function (e) {
      var r = stg.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      por.style.setProperty("--ry", (px * 14).toFixed(2) + "deg"); por.style.setProperty("--rx", (-py * 14).toFixed(2) + "deg");
    });
    stg.addEventListener("pointerleave", function () { por.style.setProperty("--ry", "0deg"); por.style.setProperty("--rx", "0deg"); });
    $$(".proj").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        c.style.setProperty("--ry", (px * 6).toFixed(2) + "deg"); c.style.setProperty("--rx", (-py * 6).toFixed(2) + "deg");
      });
      c.addEventListener("pointerleave", function () { c.style.setProperty("--ry", "0deg"); c.style.setProperty("--rx", "0deg"); });
    });
    $$(".mag").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.translate = ((e.clientX - r.left - r.width / 2) * .2).toFixed(1) + "px " + ((e.clientY - r.top - r.height / 2) * .28).toFixed(1) + "px";
      });
      b.addEventListener("pointerleave", function () { b.style.translate = ""; });
    });
  }

  /* progress bar + active nav */
  var bar = $("#bar"), links = $$(".pill a.l"), secs = ["about", "skills", "projects", "contact"].map(function (id) { return document.getElementById(id); });
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
    var cur = -1; secs.forEach(function (s, i) { if (s.getBoundingClientRect().top < window.innerHeight * 0.4) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle("on", i === cur); });
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
})();

