/* RIFAT client reviews — approved reviews render from reviews-data.js.
   New submissions go to Rifat by email (FormSubmit) and stay PENDING
   until he approves; nothing is auto-published. */
(function () {
  var wall = document.getElementById("reviewWall");
  var summary = document.getElementById("reviewSummary");
  var form = document.getElementById("reviewForm");
  var openBtn = document.getElementById("writeReviewBtn");
  if (!wall || !form) return;

  var reviews = (window.RIFAT_REVIEWS || []).filter(function (r) {
    return r && r.name && r.text && r.stars >= 1 && r.stars <= 5;
  });

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function stars(n) {
    var out = "";
    for (var i = 1; i <= 5; i++) out += '<span class="' + (i <= n ? "on" : "") + '">★</span>';
    return '<span class="rc-stars" aria-label="' + n + ' out of 5 stars">' + out + "</span>";
  }
  function initials(name) {
    var p = String(name).trim().split(/\s+/);
    return esc(((p[0] || "R")[0] + (p[1] ? p[1][0] : "")).toUpperCase());
  }
  function fmtDate(d) {
    var t = new Date(d + "T00:00:00");
    if (isNaN(t)) return esc(d || "");
    return t.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  if (!reviews.length) {
    summary.innerHTML = '<span class="mono">NO REVIEWS YET — THE FIRST ONE WILL BE REAL</span>';
    wall.innerHTML =
      '<div class="review-empty reveal">' +
      '<div class="re-stars" aria-hidden="true">☆ ☆ ☆ ☆ ☆</div>' +
      "<h3>Be the first to review</h3>" +
      "<p>Rifat's first client reviews will live here — real names, real work, real words. " +
      "If Rifat built something for you, your honest review helps the next client decide.</p></div>";
  } else {
    var avg = reviews.reduce(function (a, r) { return a + r.stars; }, 0) / reviews.length;
    summary.innerHTML =
      '<span class="rs-avg">' + avg.toFixed(1) + '</span>' + stars(Math.round(avg)) +
      '<span class="mono">FROM ' + reviews.length + " REAL CLIENT REVIEW" + (reviews.length > 1 ? "S" : "") + "</span>";
    wall.innerHTML = reviews.map(function (r, i) {
      return '<article class="review-card reveal" style="transition-delay:' + (i % 3) * 90 + 'ms">' +
        '<div class="rc-top"><span class="rc-mono" aria-hidden="true">' + initials(r.name) + "</span>" +
        '<div><strong>' + esc(r.name) + "</strong>" +
        (r.verified ? '<span class="rc-verified" title="Rifat confirmed this is a real client">✓ Verified client</span>' : "") +
        "</div>" + stars(r.stars) + "</div>" +
        "<p>" + esc(r.text) + "</p>" +
        '<div class="rc-meta"><span class="rc-chip">' + esc(r.work || "Client work") + "</span>" +
        '<span class="mono">' + fmtDate(r.date) + "</span></div></article>";
    }).join("");
  }

  /* Star picker */
  var rating = 0;
  var starRow = document.getElementById("starRow");
  var starWord = document.getElementById("starWord");
  var words = ["", "Poor", "Okay", "Good", "Great", "Excellent!"];
  for (var i = 1; i <= 5; i++) {
    (function (n) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = "★";
      b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
      b.setAttribute("aria-label", n + " star" + (n > 1 ? "s" : ""));
      b.addEventListener("click", function () { setRating(n); });
      b.addEventListener("mouseenter", function () { paint(n); });
      starRow.appendChild(b);
    })(i);
  }
  starRow.addEventListener("mouseleave", function () { paint(rating); });
  function paint(n) {
    Array.prototype.forEach.call(starRow.children, function (b, idx) {
      b.classList.toggle("on", idx < n);
    });
    starWord.textContent = n ? words[n] : "";
  }
  function setRating(n) {
    rating = n; paint(n);
    Array.prototype.forEach.call(starRow.children, function (b, idx) {
      b.setAttribute("aria-checked", idx === n - 1 ? "true" : "false");
      if (idx === n - 1) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
    });
  }

  openBtn.addEventListener("click", function () {
    form.hidden = false;
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    var first = form.querySelector("input[name=name]");
    if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 450);
  });
  if (location.hash === "#reviews" || location.hash === "#review") {
    form.hidden = false;
  }

  var err = document.getElementById("reviewError");
  var success = document.getElementById("reviewSuccess");
  var submitBtn = document.getElementById("reviewSubmit");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    err.textContent = "";
    var name = form.name.value.trim();
    var work = form.work.value;
    var text = form.text.value.trim();
    var contact = form.contact.value.trim();
    if (form._honey.value) return; /* bot */
    if (!rating) { err.textContent = "Please tap a star rating first."; return; }
    if (name.length < 2) { err.textContent = "Please write your name."; return; }
    if (!work) { err.textContent = "Please choose what Rifat built for you."; return; }
    if (text.length < 10) { err.textContent = "Please write a little more (at least 10 characters)."; return; }
    var last = +(localStorage.getItem("rifat-review-last") || 0);
    if (Date.now() - last < 60000) { err.textContent = "You just sent a review — please wait a minute."; return; }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    /* Hard 10s timeout: the form must NEVER hang on "Sending…" —
       on timeout/error the client gets a WhatsApp fallback instead. */
    var controller = ("AbortController" in window) ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, 10000) : null;
    function showFallback() {
      var msg = "Assalamu alaikum Rifat, my review for your work:%0A" +
        encodeURIComponent(rating + "/5 stars — " + work + "\n" + text + "\n— " + name);
      err.innerHTML = 'Direct sending did not work. Your review is not lost — ' +
        '<a href="https://wa.me/8801312812139?text=' + msg +
        '" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline;font-weight:700">' +
        "tap here to send it on WhatsApp instead →</a> It will appear here after Rifat approves it.";
      submitBtn.disabled = false;
      submitBtn.textContent = "Send review →";
    }
    fetch("https://formsubmit.co/ajax/rifathosen24x@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: controller ? controller.signal : undefined,
      body: JSON.stringify({
        _subject: "New RIFAT website review (pending approval): " + rating + " stars from " + name,
        _template: "table",
        Name: name,
        "Work type": work,
        "Star rating": rating + " / 5",
        Review: text,
        "Contact (private)": contact || "(not given)",
        Status: "PENDING — approve before publishing on rifat-hosen.vercel.app/#reviews"
      })
    }).then(function (r) {
        if (timer) clearTimeout(timer);
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json().catch(function () { return {}; });
      })
      .then(function (data) {
        /* FormSubmit returns {success:"true"}; anything else (e.g. the
           one-time activation pending) must not fake a success. */
        if (data && data.success !== undefined && String(data.success) !== "true") throw new Error("not accepted");
        localStorage.setItem("rifat-review-last", String(Date.now()));
        form.querySelectorAll("input,select,textarea,button").forEach(function (el) { el.disabled = true; });
        success.classList.add("show");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      })
      .catch(function () {
        if (timer) clearTimeout(timer);
        showFallback();
      });
  });
})();
