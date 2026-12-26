/* Progress reveals the name and updates the accessible progress bar. */
function createOpening({ root, loader, backdrop, isMotion, onFrame, onComplete }) {
  const protectedElements = Array.from(document.querySelectorAll("main,.dock"));
  const priorInert = protectedElements.map(el => el.inert);
  const taskWeights = new Map();
  const settledTasks = new Set();
  const started = performance.now();
  let target = 0, progress = 0, frame = 0, last = started;
  let exitStarted = null, active = true, previousNumber = -1;
  let visualFailed = false;

  loader.hidden = backdrop.hidden = false;
  root.classList.add("opening-active");
  root.dataset.opening = "loading";
  root.dataset.ready = "false";
  protectedElements.forEach(el => { el.inert = true; });

  function recalculateTarget() {
    let complete = 0, total = 0;
    for (const [name, weight] of taskWeights) {
      total += weight;
      if (settledTasks.has(name)) complete += weight;
    }
    target = total ? Math.min(100, complete / total * 100) : 0;
    root.dataset.readiness = String(Math.round(target));
  }

  function paint(passage = 0) {
    const number = Math.min(100, Math.floor(progress + .00001));
    if (number !== previousNumber) {
      loader.setAttribute("aria-valuenow", String(number));
      previousNumber = number;
    }
    root.style.setProperty("--opening-load", String(progress / 100));
    root.style.setProperty("--opening-exit", String(passage));
    if (!visualFailed) {
      try { onFrame(progress / 100, passage); }
      catch {
        visualFailed = true;
        root.dataset.openingVisualFallback = "true";
      }
    }
  }

  function finish() {
    if (!active) return;
    active = false;
    cancelAnimationFrame(frame);
    clearTimeout(emergencyLimit); clearTimeout(hardLimit); clearInterval(frameWatchdog);
    document.removeEventListener("visibilitychange", visibility);
    window.removeEventListener("pagehide", finish);
    document.removeEventListener("keydown", keyboardAccess, true);
    progress = 100; paint(1);
    loader.hidden = backdrop.hidden = true;
    root.classList.remove("opening-active");
    root.dataset.opening = "complete";
    root.dataset.ready = "true";
    root.dataset.openingDurationMs = String(Math.round(performance.now() - started));
    protectedElements.forEach((el, i) => { el.inert = priorInert[i]; });
    onComplete();
  }

  function tick(now) {
    frame = 0;
    if (!active || document.hidden) return;
    const dt = Math.min(64, now - last); last = now;
    if (exitStarted === null) {
      const distance = target - progress;
      const velocity = Math.max(.018, Math.min(.06, distance * .0065));
      progress = Math.min(target, progress + dt * velocity);
      if (target === 100 && progress >= 99.995) {
        progress = 100;
        exitStarted = now;
        root.dataset.opening = "revealing";
        root.dataset.initialized = "true";
      }
      paint();
    } else {
      const t = Math.min(1, (now - exitStarted) / (isMotion() ? 280 : 60));
      const passage = t * t * (3 - 2 * t);
      paint(passage);
      if (t >= 1) { finish(); return; }
    }
    frame = requestAnimationFrame(tick);
  }

  function visibility() {
    cancelAnimationFrame(frame); frame = 0;
    if (!document.hidden && active) { last = performance.now(); frame = requestAnimationFrame(tick); }
  }
  function keyboardAccess(event) {
    if (event.key === "Tab" || event.key === "Escape") finish();
  }

  const emergencyLimit = setTimeout(() => {
    if (target < 100) {
      root.dataset.initializationFallback = "true";
      for (const name of taskWeights.keys()) settledTasks.add(name);
      recalculateTarget();
    }
  }, 7000);
  const hardLimit = setTimeout(finish, 9000);
  // Some embedded or power-saving browsers can starve requestAnimationFrame
  // without reporting the document as hidden. Keep real progress moving without
  // making this timer the primary animation clock.
  const frameWatchdog = setInterval(() => {
    if (active && !document.hidden && performance.now() - last > 140) {
      cancelAnimationFrame(frame); frame = 0;
      tick(performance.now());
    }
  }, 100);
  document.addEventListener("visibilitychange", visibility);
  window.addEventListener("pagehide", finish);
  document.addEventListener("keydown", keyboardAccess, true);
  paint(); frame = requestAnimationFrame(tick);

  return {
    get active() { return active; },
    registerTask(name, weight) {
      if (!active || taskWeights.has(name) || !Number.isFinite(weight) || weight <= 0) return;
      taskWeights.set(name, weight); recalculateTarget();
    },
    settleTask(name, failed = false) {
      if (!taskWeights.has(name) || settledTasks.has(name)) return;
      settledTasks.add(name);
      if (failed) root.dataset.assetFallback = "true";
      recalculateTarget();
    },
    refresh() { if (active) paint(); },
    finish
  };
}
