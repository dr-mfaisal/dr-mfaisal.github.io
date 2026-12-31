/* Floating companion. Uses the homepage's existing weather display; makes no network requests. */
(() => {
  "use strict";
  const weatherStatus = document.querySelector("#pu-weather-status");
  const weatherRefresh = document.querySelector("#pu-weather-refresh");
  if (!weatherStatus || !weatherRefresh) return;

  // Customize these two settings without touching the weather code.
  const ROTATE_EVERY_MS = 18_000;
  const QUOTES = [
    "A clear question is often the shortest path to a useful answer.",
    "A worked example makes an abstract idea easier to test.",
    "When a model surprises you, inspect the assumptions before the output.",
    "A small test can reveal what a long explanation misses.",
    "Good feedback tells you what to try next.",
    "The simplest useful model is a good place to start.",
    "Write down what changed so someone else can repeat the result.",
    "One well-chosen example is worth more than a list of claims.",
    "Understanding a mistake is progress, even before it is fixed."
  ];
  const narrow = window.matchMedia("(max-width: 40rem)");
  const gutter = 12;
  const panel = document.createElement("aside");
  panel.id = "floating-dashboard";
  panel.className = "float-dashboard";
  panel.setAttribute("aria-labelledby", "float-dashboard-title");
  // The following markup is entirely local and static. API content is assigned via textContent.
  panel.innerHTML = `
    <div class="float-dashboard-head">
      <h2 id="float-dashboard-title">Weather &amp; a thought</h2>
      <div class="float-dashboard-actions">
        <button type="button" data-float-refresh aria-label="Refresh weather and quote" title="Refresh weather and quote">↻</button>
        <button type="button" data-float-close aria-label="Close weather and quote widget" title="Close widget">×</button>
      </div>
    </div>
    <p class="float-dashboard-weather" data-float-weather></p>
    <blockquote class="float-dashboard-quote"><p data-float-quote></p></blockquote>
    <div class="float-dashboard-footer">
      <button type="button" data-float-move aria-describedby="float-dashboard-move-help">Move</button>
      <button type="button" data-float-reset>Reset position</button>
    </div>
    <span class="float-dashboard-sr" id="float-dashboard-move-help">Drag to move, or press the arrow keys while this button is focused. Press Home to reset the position.</span>
  `;
  const reopen = document.createElement("button");
  reopen.type = "button";
  reopen.className = "float-dashboard-reopen";
  reopen.textContent = "Weather & thought";
  reopen.setAttribute("aria-controls", panel.id);
  const mirror = panel.querySelector("[data-float-weather]");
  const quote = panel.querySelector("[data-float-quote]");
  const move = panel.querySelector("[data-float-move]");
  const close = panel.querySelector("[data-float-close]");
  const QUOTE_STORAGE_KEY = "faisal-portfolio-last-quote";
  let currentQuote = -1;
  try {
    const previous = window.sessionStorage.getItem(QUOTE_STORAGE_KEY);
    const index = previous === null ? -1 : Number(previous);
    if (Number.isInteger(index) && index >= 0 && index < QUOTES.length) currentQuote = index;
  } catch { /* The current page still avoids repeats when storage is blocked. */ }
  let quoteTimer;
  let choiceSet = false;
  let position = null;
  let drag = null;

  function mirrorWeather() {
    mirror.textContent = weatherStatus.textContent.trim() || "Weather is loading…";
    if (position && !panel.hidden) place(position.x, position.y);
  }

  function nextQuote() {
    if (QUOTES.length === 0) {
      quote.textContent = "";
      return;
    }
    const count = currentQuote === -1 || QUOTES.length === 1 ? QUOTES.length : QUOTES.length - 1;
    const candidate = Math.floor(Math.random() * count);
    currentQuote = QUOTES.length > 1 && currentQuote !== -1 && candidate >= currentQuote ? candidate + 1 : candidate;
    quote.textContent = "“" + QUOTES[currentQuote] + "”";
    try { window.sessionStorage.setItem(QUOTE_STORAGE_KEY, String(currentQuote)); } catch { /* Optional. */ }
    if (position && !panel.hidden) place(position.x, position.y);
  }

  function scheduleQuote() {
    window.clearTimeout(quoteTimer);
    if (!panel.hidden && !document.hidden) {
      quoteTimer = window.setTimeout(() => { nextQuote(); scheduleQuote(); }, ROTATE_EVERY_MS);
    }
  }

  function setOpen(open, focusTarget = false) {
    panel.hidden = !open;
    reopen.hidden = open;
    reopen.setAttribute("aria-expanded", String(open));
    if (open) {
      if (position) place(position.x, position.y);
      if (focusTarget) close.focus();
    } else if (focusTarget) reopen.focus();
    scheduleQuote();
  }

  function reset() {
    position = null;
    panel.style.removeProperty("--float-x");
    panel.style.removeProperty("--float-y");
    panel.classList.remove("float-dashboard-placed");
  }

  function place(x, y) {
    const { width, height } = panel.getBoundingClientRect();
    const maxX = Math.max(gutter, document.documentElement.clientWidth - width - gutter);
    const maxY = Math.max(gutter, document.documentElement.clientHeight - height - gutter);
    position = { x: Math.min(Math.max(gutter, x), maxX), y: Math.min(Math.max(gutter, y), maxY) };
    panel.style.setProperty("--float-x", position.x + "px");
    panel.style.setProperty("--float-y", position.y + "px");
    panel.classList.add("float-dashboard-placed");
  }

  panel.querySelector("[data-float-refresh]").addEventListener("click", () => {
    weatherRefresh.click();
    nextQuote();
    scheduleQuote();
  });
  function closePanel() { choiceSet = true; setOpen(false, true); }
  close.addEventListener("click", closePanel);
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePanel();
  });
  reopen.addEventListener("click", () => { choiceSet = true; setOpen(true, true); });
  panel.querySelector("[data-float-reset]").addEventListener("click", reset);
  document.addEventListener("visibilitychange", scheduleQuote);
  window.addEventListener("resize", () => {
    if (position && !panel.hidden) place(position.x, position.y);
  });
  narrow.addEventListener("change", () => {
    reset();
    if (!choiceSet) setOpen(!narrow.matches);
  });
  move.addEventListener("keydown", (event) => {
    const offsets = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (event.key === "Home") {
      event.preventDefault();
      reset();
      return;
    }
    const offset = offsets[event.key];
    if (!offset) return;
    event.preventDefault();
    const rect = panel.getBoundingClientRect();
    const step = event.shiftKey ? 36 : 12;
    place(rect.left + offset[0] * step, rect.top + offset[1] * step);
  });
  move.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    const rect = panel.getBoundingClientRect();
    drag = { id: event.pointerId, dx: event.clientX - rect.left, dy: event.clientY - rect.top };
    move.setPointerCapture(event.pointerId);
  });
  move.addEventListener("pointermove", (event) => {
    if (event.pointerId !== drag?.id) return;
    place(event.clientX - drag.dx, event.clientY - drag.dy);
  });
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
    move.addEventListener(name, (event) => { if (event.pointerId === drag?.id) drag = null; });
  }
  new MutationObserver(mirrorWeather).observe(weatherStatus, { childList: true, characterData: true, subtree: true });
  mirrorWeather();
  nextQuote();
  document.body.append(panel, reopen);
  setOpen(!narrow.matches);
})();

