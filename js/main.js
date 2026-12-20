/* RIFAT — Living Machine interactions. Content lives in js/config.js. */
(function () {
  "use strict";
  var CFG = window.RIFAT_CONFIG || {};
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  if (reduced || typeof gsap === "undefined") document.body.classList.add("no-anim");

  /* ---------- Theme ---------- */
  var root = document.documentElement;
  try {
    var savedTheme = localStorage.getItem("rifat-theme");
    if (savedTheme) root.dataset.theme = savedTheme;
  } catch (e) {}
  function toggleTheme() {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("rifat-theme", root.dataset.theme); } catch (e) {}
    if (window.__rifatRetint) window.__rifatRetint();
  }
  $("#themeBtn").addEventListener("click", toggleTheme);

  /* ---------- Boot sequence (max ~2.4s, skippable) ---------- */
  var boot = $("#boot"), bootLog = $("#bootLog"), bootFill = $("#bootFill"), bootPct = $("#bootPct");
  var bootLines = [
    "> Initializing RIFAT core .......... OK",
    "> Loading neural modules ........... OK",
    "> Connecting Rifav · Milr · RIFOI .. OK",
    "> Calibrating living interface ..... OK",
    "> Welcome to the lab."
  ];
  var bootDone = false;
  function finishBoot() {
    if (bootDone) return; bootDone = true;
    bootFill.style.width = "100%"; bootPct.textContent = "100%";
    setTimeout(function () {
      boot.classList.add("done");
      heroIntro();
      setTimeout(function () { boot.classList.add("gone"); }, 850);
    }, reduced ? 0 : 220);
  }
  $("#bootSkip").addEventListener("click", finishBoot);
  if (reduced) { bootLog.textContent = bootLines.join("\n"); finishBoot(); }
  else {
    var li = 0, pct = 0;
    var lineTimer = setInterval(function () {
      if (li < bootLines.length) { bootLog.textContent += bootLines[li++] + "\n"; }
      else clearInterval(lineTimer);
    }, 340);
    var pctTimer = setInterval(function () {
      pct = Math.min(100, pct + Math.random() * 13 + 5);
      bootFill.style.width = pct + "%";
      bootPct.textContent = Math.floor(pct) + "%";
      if (pct >= 100) { clearInterval(pctTimer); finishBoot(); }
    }, 150);
    setTimeout(finishBoot, 2600); /* hard cap */
  }

  /* ---------- Split hero title + intro ---------- */
  $$("[data-split]").forEach(function (el) {
    var text = el.textContent; el.textContent = "";
    text.split("").forEach(function (ch) {
      var s = document.createElement("span"); s.className = "ch"; s.textContent = ch; el.appendChild(s);
    });
  });
  function heroIntro() {
    if (typeof gsap === "undefined" || reduced) return;
    gsap.to(".ht-line .ch", { y: 0, duration: 0.9, stagger: 0.055, ease: "power4.out" });
    gsap.fromTo(".hero .reveal", { opacity: 0, y: 34 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, delay: 0.35, ease: "power3.out" });
  }

  /* ---------- Typing rotator ---------- */
  var typedEl = $("#typed"), words = CFG.typed || ["software that thinks"];
  if (reduced) { typedEl.textContent = words[0]; }
  else {
    var wi = 0, ci = 0, deleting = false;
    (function type() {
      var word = words[wi];
      ci += deleting ? -1 : 1;
      typedEl.textContent = word.slice(0, ci);
      var wait = deleting ? 34 : 68;
      if (!deleting && ci === word.length) { wait = 1700; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; wait = 320; }
      setTimeout(type, wait);
    })();
  }

  /* ---------- Clocks ---------- */
  function tickClock() {
    var now = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Dhaka" });
    $$(".clock").forEach(function (el) { el.textContent = now + " BDT"; });
    var hc = $("#heroClock"); if (hc) hc.textContent = now + " BDT";
  }
  tickClock(); setInterval(tickClock, 1000);
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Marquee ---------- */
  var caps = ["AI", "Machine Learning", "Web Platforms", "Mobile Apps", "Automation", "E-commerce", "Realtime", "Bangla + English"];
  var track = $("#marqueeTrack"), half = "";
  caps.forEach(function (c) { half += "<span>" + c + "<i>✦</i></span>"; });
  track.innerHTML = half + half;

  /* ---------- Products (horizontal showcase) ---------- */
  var htrack = $("#htrack");
  (CFG.products || []).forEach(function (p) {
    var a = document.createElement("a");
    a.className = "pcard"; a.href = p.url; a.target = "_blank"; a.rel = "noopener";
    a.dataset.cursor = "Open"; a.style.setProperty("--pc", p.accent);
    a.setAttribute("aria-label", p.name + " — open live product");
    a.innerHTML =
      '<div class="glare"></div>' +
      '<div class="pcard-top"><span>SYSTEM ' + p.index + '</span><span class="pstatus">' + p.status + '</span></div>' +
      '<div class="pglyph" aria-hidden="true">' + p.glyph + "</div>" +
      "<h3>" + p.name + "</h3><p>" + p.line + "</p>" +
      '<div class="ptags">' + p.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("") + "</div>" +
      '<span class="popen">Open live product ↗</span>';
    htrack.appendChild(a);
  });
  /* Card tilt + glare */
  if (fine && !reduced) $$(".pcard, .tile").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", x * 100 + "%");
      card.style.setProperty("--my", y * 100 + "%");
      if (card.classList.contains("pcard")) {
        card.style.transform = "perspective(900px) rotateY(" + (x - 0.5) * 9 + "deg) rotateX(" + (0.5 - y) * 9 + "deg)";
      }
    });
    card.addEventListener("mouseleave", function () { card.style.transform = ""; });
  });

  /* ---------- Stats ---------- */
  var statsEl = $("#stats");
  (CFG.stats || []).forEach(function (s) {
    var d = document.createElement("div"); d.className = "stat reveal";
    d.innerHTML = '<b data-count="' + s.value + '" data-suffix="' + (s.suffix || "") + '">0</b><span>' +
      s.label + "</span><small>" + s.note + "</small>";
    statsEl.appendChild(d);
  });

  /* ---------- Principles slider ---------- */
  var sliderTrack = $("#sliderTrack"), slideIdx = 0;
  (CFG.principles || []).forEach(function (p) {
    var f = document.createElement("figure"); f.className = "slide";
    f.innerHTML = "<blockquote>“" + p.quote + "”</blockquote><figcaption>" + p.by + "</figcaption>";
    sliderTrack.appendChild(f);
  });
  var slideTotal = (CFG.principles || []).length || 1;
  function goSlide(i) {
    slideIdx = (i + slideTotal) % slideTotal;
    sliderTrack.style.transition = reduced ? "none" : "transform .65s cubic-bezier(.7,0,.2,1)";
    sliderTrack.style.transform = "translateX(-" + slideIdx * 100 + "%)";
    $("#slideCount").textContent = (slideIdx + 1) + " / " + slideTotal;
  }
  $("#slidePrev").addEventListener("click", function () { goSlide(slideIdx - 1); });
  $("#slideNext").addEventListener("click", function () { goSlide(slideIdx + 1); });
  var slider = $("#slider"), dragX = null;
  slider.addEventListener("pointerdown", function (e) { dragX = e.clientX; });
  slider.addEventListener("pointerup", function (e) {
    if (dragX == null) return;
    var dx = e.clientX - dragX; dragX = null;
    if (dx < -46) goSlide(slideIdx + 1); else if (dx > 46) goSlide(slideIdx - 1);
  });
  slider.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") goSlide(slideIdx + 1);
    if (e.key === "ArrowLeft") goSlide(slideIdx - 1);
  });

  /* ---------- Founder + footer socials ---------- */
  var socialHTML = (CFG.socials || []).map(function (s) {
    return '<a href="' + s.url + '" target="_blank" rel="noopener">' + s.label + " ↗</a>";
  }).join("");
  $("#founderLinks").innerHTML = socialHTML;
  $("#footSocials").innerHTML = socialHTML;
  $("#waBtn").href = CFG.whatsapp || "#";
  $("#mailBtn").href = "mailto:" + (CFG.email || "");

  /* ---------- Milr demo chat ---------- */
  var chatBody = $("#chatBody");
  function addMsg(text, who) {
    var d = document.createElement("div");
    d.className = "msg " + who; d.textContent = text;
    chatBody.appendChild(d);
    chatBody.scrollTop = chatBody.scrollHeight;
    return d;
  }
  /* CONNECT REAL MILR API HERE: replace this mock with
     fetch("https://milr-gamma.vercel.app/api/chat", {method:"POST", ...}) */
  function mockReply(q) {
    var low = q.toLowerCase();
    var list = CFG.aiAnswers || [];
    for (var i = 0; i < list.length; i++) {
      for (var j = 0; j < list[i].match.length; j++) {
        if (low.indexOf(list[i].match[j]) !== -1) return list[i].reply;
      }
    }
    return CFG.aiFallback || "Open the full Milr to ask that.";
  }
  function askMilr(q) {
    if (!q.trim()) return;
    addMsg(q, "me");
    var typing = document.createElement("div");
    typing.className = "msg bot typing"; typing.innerHTML = "<i></i><i></i><i></i>";
    chatBody.appendChild(typing); chatBody.scrollTop = chatBody.scrollHeight;
    var reply = mockReply(q);
    setTimeout(function () {
      typing.remove();
      var bubble = addMsg("", "bot");
      if (reduced) { bubble.textContent = reply; return; }
      var i = 0;
      var iv = setInterval(function () {
        i += 2; bubble.textContent = reply.slice(0, i);
        chatBody.scrollTop = chatBody.scrollHeight;
        if (i >= reply.length) clearInterval(iv);
      }, 16);
    }, reduced ? 60 : 650);
  }
  addMsg("Hello, I am Milr — the AI built inside RIFAT. Ask me about Rifav, RIFOI, or what we can build for you.", "bot");
  $("#chatForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = $("#chatInput");
    askMilr(input.value); input.value = "";
  });
  $$("[data-ask]").forEach(function (chip) {
    chip.addEventListener("click", function () { askMilr(chip.dataset.ask); });
  });

  /* ---------- Terminal typing ---------- */
  var termLines = [
    '<span class="c"># RIFAT build log — live systems</span>',
    '<span class="g">$</span> rifat deploy rifav',
    '  ✓ social graph · calls · music · push',
    '<span class="g">$</span> rifat train milr --verified',
    '  ✓ 281+ knowledge chunks, sources checked',
    '<span class="g">$</span> rifat ship rifoi',
    '  ✓ 273 products · cash on delivery',
    '<span class="o">$</span> rifat status',
    '  <span class="y">3 systems live. 1 founder. 0 fake numbers.</span>',
    '<span class="g">$</span> <span class="caret"></span>'
  ];
  var termBody = $("#termBody"), termStarted = false;
  function runTerminal() {
    if (termStarted) return; termStarted = true;
    if (reduced) { termBody.innerHTML = termLines.join("\n"); return; }
    var i = 0;
    (function next() {
      if (i >= termLines.length) return;
      termBody.innerHTML += termLines[i++] + "\n";
      setTimeout(next, 420);
    })();
  }

  /* ---------- Smooth scroll (Lenis) + GSAP storytelling ---------- */
  var lenis = null;
  if (typeof Lenis !== "undefined" && typeof ResizeObserver !== "undefined" && !reduced) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }
  function scrollToEl(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70 });
    else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var target = $(a.getAttribute("href"));
      if (target) { e.preventDefault(); closeMenu(); scrollToEl(target); }
    });
  });

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on("scroll", ScrollTrigger.update);
    $$(".section .reveal, footer .reveal").forEach(function (el) {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.95, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%" }
      });
    });
    /* Horizontal products: vertical scroll moves the bench sideways. */
    var hwrap = $("#hwrap");
    var getDist = function () { return Math.max(0, htrack.scrollWidth - hwrap.clientWidth + 40); };
    gsap.to(htrack, {
      x: function () { return -getDist(); }, ease: "none",
      scrollTrigger: {
        trigger: "#work", start: "top 12%", end: function () { return "+=" + getDist(); },
        scrub: 0.6, pin: true, anticipatePin: 1, invalidateOnRefresh: true
      }
    });
    /* Counters */
    $$("[data-count]").forEach(function (el) {
      var end = parseFloat(el.dataset.count), suffix = el.dataset.suffix || "";
      ScrollTrigger.create({
        trigger: el, start: "top 88%", once: true,
        onEnter: function () {
          var obj = { v: 0 };
          gsap.to(obj, {
            v: end, duration: 1.6, ease: "power2.out",
            onUpdate: function () { el.textContent = Math.round(obj.v) + suffix; }
          });
        }
      });
    });
    ScrollTrigger.create({ trigger: "#hood", start: "top 70%", once: true, onEnter: runTerminal });
  } else {
    $$("[data-count]").forEach(function (el) { el.textContent = el.dataset.count + (el.dataset.suffix || ""); });
    /* No GSAP: products scroll natively sideways. */
    $("#hwrap").style.overflowX = "auto";
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en, ob) {
        if (en[0].isIntersecting) { runTerminal(); ob.disconnect(); }
      }).observe($("#hood"));
    } else runTerminal();
  }

  /* ---------- Progress, rail, back-to-top ---------- */
  var progressBar = $("#progress i"), toTop = $("#toTop"), railLabel = $("#railLabel");
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight;
    progressBar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    toTop.classList.toggle("show", scrollY > 700);
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  toTop.addEventListener("click", function () {
    if (lenis) lenis.scrollTo(0); else scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
  if ("IntersectionObserver" in window) {
    var railIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) railLabel.textContent = en.target.dataset.rail;
      });
    }, { rootMargin: "-42% 0px -42% 0px" });
    $$("[data-rail]").forEach(function (s) { railIO.observe(s); });
  }

  /* ---------- Menu ---------- */
  var menu = $("#menu"), menuBtn = $("#menuBtn");
  function closeMenu() {
    menu.classList.remove("open"); menuBtn.classList.remove("open");
    menu.setAttribute("aria-hidden", "true"); menuBtn.setAttribute("aria-expanded", "false");
    if (lenis) lenis.start();
  }
  menuBtn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    menuBtn.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      $$("#menu nav a").forEach(function (a, i) { a.style.transitionDelay = (0.08 + i * 0.06) + "s"; });
      if (lenis) lenis.stop();
    } else if (lenis) lenis.start();
  });

  /* ---------- Command palette ---------- */
  var palette = $("#palette"), paletteInput = $("#paletteInput"), paletteList = $("#paletteList");
  var commands = [
    { label: "What we build", hint: "Section", go: "#build" },
    { label: "Products — Rifav, Milr, RIFOI", hint: "Section", go: "#work" },
    { label: "Try Milr AI demo", hint: "Section", go: "#milr" },
    { label: "How we work", hint: "Section", go: "#process" },
    { label: "Under the hood", hint: "Section", go: "#hood" },
    { label: "Founder — Rifat Hosen", hint: "Section", go: "#founder" },
    { label: "FAQ", hint: "Section", go: "#faq" },
    { label: "Start a project", hint: "Contact", go: "#contact" },
    { label: "Open Rifav", hint: "Live app", url: "https://rifav-app.vercel.app" },
    { label: "Open Milr AI", hint: "Live AI", url: "https://milr-gamma.vercel.app" },
    { label: "Open RIFOI store", hint: "Live store", url: "https://rifoi.vercel.app" },
    { label: "Toggle light / dark theme", hint: "Action", action: toggleTheme },
    { label: "WhatsApp Rifat", hint: "Contact", url: CFG.whatsapp }
  ];
  var selIdx = 0, shown = commands;
  function renderPalette() {
    paletteList.innerHTML = shown.map(function (c, i) {
      return '<li data-i="' + i + '" class="' + (i === selIdx ? "sel" : "") + '"><b>' + c.label + "</b><span>" + c.hint + "</span></li>";
    }).join("") || '<li><b>No match</b><span>try “milr”</span></li>';
    $$("#paletteList li[data-i]").forEach(function (li) {
      li.addEventListener("click", function () { runCommand(shown[+li.dataset.i]); });
    });
  }
  function openPalette() {
    palette.classList.add("open"); palette.setAttribute("aria-hidden", "false");
    paletteInput.value = ""; shown = commands; selIdx = 0; renderPalette();
    setTimeout(function () { paletteInput.focus(); }, 30);
    if (lenis) lenis.stop();
  }
  function closePalette() {
    palette.classList.remove("open"); palette.setAttribute("aria-hidden", "true");
    if (lenis) lenis.start();
  }
  function runCommand(c) {
    if (!c) return;
    closePalette();
    if (c.action) c.action();
    else if (c.url) window.open(c.url, "_blank", "noopener");
    else if (c.go) scrollToEl($(c.go));
  }
  $("#paletteBtn").addEventListener("click", openPalette);
  palette.addEventListener("click", function (e) { if (e.target === palette) closePalette(); });
  paletteInput.addEventListener("input", function () {
    var q = paletteInput.value.toLowerCase();
    shown = commands.filter(function (c) { return c.label.toLowerCase().indexOf(q) !== -1; });
    selIdx = 0; renderPalette();
  });
  paletteInput.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); selIdx = Math.min(shown.length - 1, selIdx + 1); renderPalette(); }
    if (e.key === "ArrowUp") { e.preventDefault(); selIdx = Math.max(0, selIdx - 1); renderPalette(); }
    if (e.key === "Enter") runCommand(shown[selIdx]);
  });
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); }
    if (e.key === "Escape") { closePalette(); closeMenu(); }
  });

  /* ---------- Cursor, magnetic, scramble ---------- */
  if (fine && !reduced) {
    var cursor = $("#cursor"), dot = $("#cursorDot"), label = $("#cursorLabel");
    var cx = -100, cy = -100, rx = -100, ry = -100;
    addEventListener("mousemove", function (e) {
      cx = e.clientX; cy = e.clientY;
      dot.style.left = cx + "px"; dot.style.top = cy + "px";
    }, { passive: true });
    (function cursorLoop() {
      rx += (cx - rx) * 0.16; ry += (cy - ry) * 0.16;
      cursor.style.left = rx + "px"; cursor.style.top = ry + "px";
      requestAnimationFrame(cursorLoop);
    })();
    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest("[data-cursor], a, button, summary, .tile");
      if (t) {
        label.textContent = (t.dataset && t.dataset.cursor) || "";
        cursor.classList.toggle("big", !!(t.dataset && t.dataset.cursor));
      } else cursor.classList.remove("big");
    });
    $$(".magnetic").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.22 + "px," +
          (e.clientY - r.top - r.height / 2) * 0.3 + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
    var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$";
    $$(".scramble").forEach(function (el) {
      var original = el.textContent, iv = null;
      el.addEventListener("mouseenter", function () {
        var frame = 0; clearInterval(iv);
        iv = setInterval(function () {
          frame++;
          el.textContent = original.split("").map(function (ch, i) {
            if (ch === " " || i < frame - 2) return ch;
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          }).join("");
          if (frame > original.length + 3) { clearInterval(iv); el.textContent = original; }
        }, 32);
      });
    });
  }

  /* ---------- Easter egg: Konami or 5 logo clicks ---------- */
  function burst(x, y) {
    if (reduced) return;
    var colors = ["#00e5a0", "#ff6402", "#ffd166", "#4da3ff"];
    for (var i = 0; i < 42; i++) {
      var p = document.createElement("span");
      p.className = "burst";
      p.style.background = colors[i % colors.length];
      p.style.left = x + "px"; p.style.top = y + "px";
      document.body.appendChild(p);
      var ang = Math.random() * Math.PI * 2, dist = 90 + Math.random() * 240;
      p.animate([
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: "translate(" + Math.cos(ang) * dist + "px," + (Math.sin(ang) * dist + 130) + "px) scale(0)", opacity: 0 }
      ], { duration: 950 + Math.random() * 500, easing: "cubic-bezier(.2,.8,.3,1)" })
        .onfinish = (function (el) { return function () { el.remove(); }; })(p);
    }
  }
  var konami = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
  var kIdx = 0;
  document.addEventListener("keydown", function (e) {
    kIdx = e.key.toLowerCase() === konami[kIdx] ? kIdx + 1 : 0;
    if (kIdx === konami.length) { kIdx = 0; burst(innerWidth / 2, innerHeight / 3); }
  });
  var logoClicks = 0;
  $("#brandLogo").addEventListener("click", function (e) {
    if (++logoClicks >= 5) { logoClicks = 0; burst(e.clientX, e.clientY); }
  });

  /* ---------- Contact form (opens email app, fully validated) ---------- */
  $("#contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, err = $("#formError"), els = f.elements;
    var name = els.namedItem("name").value.trim(), email = els.namedItem("email").value.trim(), msg = els.namedItem("message").value.trim();
    if (!name || !msg) { err.textContent = "NAME AND MESSAGE ARE REQUIRED."; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = "PLEASE ENTER A VALID EMAIL."; return; }
    err.textContent = "";
    var subject = encodeURIComponent("RIFAT project — " + els.namedItem("type").value + " (" + name + ")");
    var body = encodeURIComponent(
      "Name: " + name + "\nEmail: " + email + "\nProject type: " + els.namedItem("type").value +
      "\nBudget: " + els.namedItem("budget").value + "\n\n" + msg);
    $("#formSuccess").classList.add("show");
    setTimeout(function () {
      location.href = "mailto:" + CFG.email + "?subject=" + subject + "&body=" + body;
    }, 650);
  });

  /* ---------- Newsletter (mailto subscribe) ---------- */
  $("#newsForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var email = $("#newsInput").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $("#newsMsg").textContent = "ENTER A VALID EMAIL."; return;
    }
    $("#newsMsg").textContent = "OPENING YOUR EMAIL APP TO CONFIRM…";
    location.href = "mailto:" + CFG.email + "?subject=" +
      encodeURIComponent("Subscribe to RIFAT lab dispatch") + "&body=" +
      encodeURIComponent("Please add " + email + " to the RIFAT lab dispatch.");
  });
})();
