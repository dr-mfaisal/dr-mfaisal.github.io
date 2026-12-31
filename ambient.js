(() => {
  "use strict";

  // Edit these settings to change the pace. Times are in seconds.
  const settings = { sceneSeconds: 24, fadeSeconds: 1.1, maxFps: 30, maxPixelRatio: 1.75 };
  const panel = document.querySelector("#ambient");
  const canvas = document.querySelector("#ambient-canvas");
  if (!panel || !canvas) return;
  let ctx;
  try { ctx = canvas.getContext("2d"); } catch { return; }
  if (!ctx) return;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = document.querySelector("#ambient-toggle");
  const next = document.querySelector("#ambient-next");
  const name = document.querySelector("#ambient-name");
  const announcement = document.querySelector("#ambient-announcement");
  const keys = { last: "portfolio-ambient-last", paused: "portfolio-ambient-paused" };
  const load = key => {
    try { return window.sessionStorage.getItem(key); } catch { return null; }
  };
  const save = (key, value) => {
    try { window.sessionStorage.setItem(key, String(value)); } catch {}
  };
  const tau = 2 * Math.PI;
  const ease = x => x * x * (3 - 2 * x);
  const ink = (rgb, alpha) => `rgba(${rgb},${alpha})`;
  let width = 0;
  let height = 0;
  let scale = 1;
  let colors = [];
  let visible = !("IntersectionObserver" in window);
  let paused = motion.matches || load(keys.paused) === "true";
  let raf = null;
  let previousTime = null;
  let elapsed = 0;
  let sceneAge = 0;

  // Rotate actual 3D points, then project them onto the Canvas.
  function camera(yaw, pitch, zoom = 1) {
    const sy = Math.sin(yaw), cy = Math.cos(yaw);
    const sx = Math.sin(pitch), cx = Math.cos(pitch);
    return (x, y, z) => {
      const vx = x * cy + z * sy;
      const vz = z * cy - x * sy;
      const vy = y * cx - vz * sx;
      const depth = y * sx + vz * cx;
      const size = (scale * zoom) / (1 - depth * .13);
      return { x: width / 2 + vx * size, y: height / 2 - vy * size, depth };
    };
  }
  function curve(count, pointAt, rgb, alpha, lineWidth = 1) {
    ctx.beginPath();
    for (let i = 0; i <= count; i += 1) {
      const p = pointAt(i / count);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = ink(rgb, alpha);
    ctx.stroke();
  }
  function dot(point, radius, rgb, alpha) {
    ctx.beginPath();
    ctx.arc(point.x, point.y, radius, 0, tau);
    ctx.fillStyle = ink(rgb, alpha);
    ctx.fill();
  }
  function tide(t) {
    const project = camera(-.35 + .09 * Math.sin(t * .15), .59, .96);
    const point = (x, z) => project(x, .26 * Math.sin(1.9 * x + 1.5 * z - t * .38) + .11 * Math.cos(2.1 * z + t * .24), z);
    for (let i = 0; i <= 14; i += 1) {
      const z = (i / 14 - .5) * 3;
      curve(32, u => point((u - .5) * 3.65, z), colors[Math.min(3, Math.floor(i * 4 / 15))], .49 + .17 * i / 14, i % 3 === 0 ? 1.55 : 1.2);
    }
    for (let i = 0; i <= 12; i += 1) {
      const x = (i / 12 - .5) * 3.65;
      curve(32, u => point(x, (u - .5) * 3), colors[Math.min(3, Math.floor(i * 4 / 13))], .19);
    }
  }
  function orbit(t) {
    const project = camera(.2 + t * .08, .51, 1.12);
    for (let r = 0; r < 4; r += 1) {
      const radius = .75 + .265 * r;
      const tilt = r % 2 === 0 ? .27 : -.12;
      const onRing = a => {
        const flatten = Math.sin(a) * radius;
        return project(radius * Math.cos(a), tilt * radius * Math.cos(a) + .17 * flatten, flatten);
      };
      const color = colors[r];
      curve(58, u => onRing(u * tau), color, .58, 1.45);
      const p = onRing(t * (.37 - r * .054) + r * 1.62);
      dot(p, 3 + .65 * (p.depth + 1), color, .92);
      dot(p, 6 + .85 * (p.depth + 1), color, .16);
    }
    const core = project(0, 0, 0);
    [20, 13, 7].forEach((r, i) => dot(core, r, colors[3], [.07, .14, .68][i]));
  }
  function ribbon(t) {
    const project = camera(-.28 + t * .049, .28 + .12 * Math.sin(t * .18), 1.04);
    const point = (a, spread) => {
      const radius = 1.24 + spread * Math.cos(a * 1.5 + t * .12);
      return project(radius * Math.cos(a), spread * Math.sin(a * 1.5 + t * .12) + .23 * Math.sin(a * 2), radius * Math.sin(a));
    };
    for (let i = 0; i <= 8; i += 1) {
      const spread = (i / 8 - .5) * .57;
      curve(100, u => point(u * tau * 2, spread), colors[Math.min(3, Math.floor(i * 4 / 9))], .51, i % 2 === 0 ? 1.45 : 1.15);
    }
    for (let i = 0; i < 43; i += 1) {
      const a = i * tau / 43;
      curve(1, u => point(a, (u - .5) * .57), colors[Math.floor(i * 4 / 43)], .34);
    }
  }

  const scenes = [
    { key: "tide", title: "Tidal grid", render: tide },
    { key: "orbit", title: "Orbital rings", render: orbit },
    { key: "ribbon", title: "Twisted ribbon", render: ribbon }
  ];
  const last = load(keys.last);
  const n = last === null ? -1 : Number(last);
  let index = Number.isInteger(n) && n >= 0 && n < scenes.length
    ? (n + 1) % scenes.length
    : Math.floor(Math.random() * scenes.length);

  function setScene(nextIndex, manual = false) {
    index = nextIndex;
    sceneAge = 0;
    panel.dataset.scene = scenes[index].key;
    readPalette();
    name.textContent = `Scene: ${scenes[index].title}`;
    save(keys.last, index);
    if (manual) announcement.textContent = `Now showing ${scenes[index].title}.`;
  }
  function draw(opacity = 1) {
    if (!(width > 0 && height > 0)) return;
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = opacity;
    scenes[index].render(elapsed);
    ctx.globalAlpha = 1;
  }
  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    width = rect.width;
    height = rect.height;
    scale = Math.min(width / 5.4, height / 3.85);
    const ratio = Math.min(window.devicePixelRatio || 1, settings.maxPixelRatio);
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    draw();
  }
  function readPalette(redraw = false) {
    const style = getComputedStyle(panel);
    colors = ["a", "b", "c", "d"].map(c => style.getPropertyValue(`--ambient-${c}`).trim());
    if (redraw) draw();
  }
  function shouldPlay() { return !paused && visible && !document.hidden; }
  function frame(stamp) {
    raf = null;
    if (!shouldPlay()) { previousTime = null; return; }
    if (previousTime === null) previousTime = stamp;
    const delta = stamp - previousTime;
    if (delta >= 1000 / settings.maxFps - .6) {
      previousTime = stamp;
      const amount = Math.min(delta / 1000, .075);
      elapsed += amount;
      sceneAge += amount;
      if (sceneAge >= settings.sceneSeconds) {
        setScene((index + 1) % scenes.length);
        fadeIn = true;
      }
      const progress = Math.min(1, (settings.sceneSeconds - sceneAge) / settings.fadeSeconds,
        fadeIn ? sceneAge / settings.fadeSeconds : 1);
      if (progress >= 1) fadeIn = false;
      draw(.035 + .965 * ease(Math.max(0, progress)));
    }
    raf = window.requestAnimationFrame(frame);
  }
  let fadeIn = false;
  function sync() {
    toggle.textContent = paused ? "Play animation" : "Pause animation";
    if (shouldPlay() && raf === null) {
      previousTime = null;
      raf = window.requestAnimationFrame(frame);
    } else if (!shouldPlay() && raf !== null) {
      window.cancelAnimationFrame(raf);
      raf = null;
      previousTime = null;
    }
  }
  toggle.addEventListener("click", () => {
    paused = !paused;
    save(keys.paused, paused);
    sync();
    if (paused) draw();
  });
  next.addEventListener("click", () => {
    setScene((index + 1) % scenes.length, true);
    fadeIn = false;
    draw();
  });
  const onMotionPreference = event => {
    if (event.matches) {
      paused = true;
      sync();
      draw();
    }
  };
  if (motion.addEventListener) motion.addEventListener("change", onMotionPreference);
  else if (motion.addListener) motion.addListener(onMotionPreference);
  document.addEventListener("visibilitychange", sync);
  panel.hidden = false;
  setScene(index);
  resize();
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas.parentElement);
  else window.addEventListener("resize", resize);
  if ("IntersectionObserver" in window) new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  new MutationObserver(() => readPalette(true)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  sync();
})();
