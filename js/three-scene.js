/* RIFAT hero — living neural particle field (Three.js).
   Reacts to mouse / touch / device tilt. Pauses off-screen or when tab hidden.
   Falls back silently if WebGL is unavailable. */
(function () {
  var canvas = document.getElementById("neural");
  if (!canvas || typeof THREE === "undefined") return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(58, 1, 0.1, 100);
  camera.position.z = 26;

  var mobile = Math.min(window.innerWidth, window.innerHeight) < 640;
  var COUNT = mobile ? 90 : 170;
  var SPREAD = { x: 34, y: 20, z: 12 };
  var pos = new Float32Array(COUNT * 3);
  var vel = [];
  for (var i = 0; i < COUNT; i++) {
    pos[i * 3] = (Math.random() - 0.5) * SPREAD.x;
    pos[i * 3 + 1] = (Math.random() - 0.5) * SPREAD.y;
    pos[i * 3 + 2] = (Math.random() - 0.5) * SPREAD.z;
    vel.push({
      x: (Math.random() - 0.5) * 0.016,
      y: (Math.random() - 0.5) * 0.016,
      z: (Math.random() - 0.5) * 0.008
    });
  }
  var geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  var accent = new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#00e5a0");
  var points = new THREE.Points(geo, new THREE.PointsMaterial({
    color: accent, size: mobile ? 0.16 : 0.13, transparent: true, opacity: 0.9,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  scene.add(points);

  var MAXLINES = COUNT * 6;
  var linePos = new Float32Array(MAXLINES * 6);
  var lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
  var lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({
    color: accent, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false
  }));
  scene.add(lines);

  /* A warm secondary node — the lab's heartbeat. */
  var heart = new THREE.Mesh(
    new THREE.SphereGeometry(0.34, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0xff6402, transparent: true, opacity: 0.95 })
  );
  heart.position.set(9, 3.4, 0);
  scene.add(heart);

  var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  function onMove(cx, cy) {
    mouse.tx = (cx / window.innerWidth - 0.5) * 2;
    mouse.ty = (cy / window.innerHeight - 0.5) * 2;
  }
  window.addEventListener("mousemove", function (e) { onMove(e.clientX, e.clientY); }, { passive: true });
  window.addEventListener("touchmove", function (e) {
    if (e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  window.addEventListener("deviceorientation", function (e) {
    if (e.gamma != null) { mouse.tx = Math.max(-1, Math.min(1, e.gamma / 32)); }
    if (e.beta != null) { mouse.ty = Math.max(-1, Math.min(1, (e.beta - 45) / 32)); }
  }, { passive: true });

  function resize() {
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  var visible = true, onScreen = true;
  document.addEventListener("visibilitychange", function () { visible = !document.hidden; });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { onScreen = en[0].isIntersecting; }).observe(canvas);
  }

  var LINK = mobile ? 4.6 : 5.4;
  var t = 0;
  function frame() {
    requestAnimationFrame(frame);
    if (!visible || !onScreen) return;
    t += 0.008;
    mouse.x += (mouse.tx - mouse.x) * 0.045;
    mouse.y += (mouse.ty - mouse.y) * 0.045;

    var p = geo.attributes.position.array;
    var mx = mouse.x * SPREAD.x * 0.42, my = -mouse.y * SPREAD.y * 0.42;
    for (var i = 0; i < COUNT; i++) {
      var ix = i * 3;
      p[ix] += vel[i].x; p[ix + 1] += vel[i].y; p[ix + 2] += vel[i].z;
      /* Gentle attraction toward the pointer — the organism notices you. */
      var dx = mx - p[ix], dy = my - p[ix + 1];
      var d2 = dx * dx + dy * dy;
      if (d2 < 42 && d2 > 0.4) { p[ix] += dx * 0.0016; p[ix + 1] += dy * 0.0016; }
      if (Math.abs(p[ix]) > SPREAD.x / 2) vel[i].x *= -1;
      if (Math.abs(p[ix + 1]) > SPREAD.y / 2) vel[i].y *= -1;
      if (Math.abs(p[ix + 2]) > SPREAD.z / 2) vel[i].z *= -1;
    }
    geo.attributes.position.needsUpdate = true;

    var lp = lineGeo.attributes.position.array, n = 0;
    for (var a = 0; a < COUNT && n < MAXLINES; a++) {
      for (var b = a + 1; b < COUNT && n < MAXLINES; b++) {
        var ax = p[a * 3], ay = p[a * 3 + 1], az = p[a * 3 + 2];
        var bx = p[b * 3], by = p[b * 3 + 1], bz = p[b * 3 + 2];
        var ddx = ax - bx, ddy = ay - by, ddz = az - bz;
        if (ddx * ddx + ddy * ddy + ddz * ddz < LINK * LINK) {
          var o = n * 6;
          lp[o] = ax; lp[o + 1] = ay; lp[o + 2] = az;
          lp[o + 3] = bx; lp[o + 4] = by; lp[o + 5] = bz;
          n++;
        }
      }
    }
    lineGeo.setDrawRange(0, n * 2);
    lineGeo.attributes.position.needsUpdate = true;

    heart.position.y = 3.4 + Math.sin(t * 2.1) * 0.45;
    var s = 1 + Math.sin(t * 4.2) * 0.16;
    heart.scale.set(s, s, s);
    scene.rotation.y = mouse.x * 0.16 + Math.sin(t * 0.4) * 0.03;
    scene.rotation.x = mouse.y * 0.1;
    renderer.render(scene, camera);
  }
  if (reduced) { renderer.render(scene, camera); } else { frame(); }

  /* Theme changes re-tint the organism. */
  window.__rifatRetint = function () {
    var c = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    if (c) { points.material.color.set(c); lines.material.color.set(c); }
    if (reduced) renderer.render(scene, camera);
  };
})();
