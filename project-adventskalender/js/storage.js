/**
 * Persistenz des Spielzustands in localStorage.
 * Schema: { version, solvedDays, layout, startedAt }
 */

function createLayout() {
  const days = [];
  for (let day = 1; day <= TOTAL_DAYS; day += 1) {
    if (day !== BIG_DAY) {
      days.push(day);
    }
  }

  shuffleInPlace(days);

  // Position 0 ist die große Kachel und bleibt Türchen 24.
  return [BIG_DAY].concat(days);
}

function shuffleInPlace(items) {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = items[i];
    items[i] = items[j];
    items[j] = tmp;
  }
  return items;
}

function createInitialState() {
  return {
    version: STATE_VERSION,
    solvedDays: [],
    layout: createLayout(),
    startedAt: new Date().toISOString()
  };
}

function isValidState(candidate) {
  if (!candidate || typeof candidate !== "object") {
    return false;
  }
  if (candidate.version !== STATE_VERSION) {
    return false;
  }
  if (!Array.isArray(candidate.solvedDays) || !Array.isArray(candidate.layout)) {
    return false;
  }
  if (candidate.layout.length !== TOTAL_DAYS) {
    return false;
  }

  const seen = new Set();
  for (const day of candidate.layout) {
    if (!Number.isInteger(day) || day < 1 || day > TOTAL_DAYS || seen.has(day)) {
      return false;
    }
    seen.add(day);
  }

  for (const day of candidate.solvedDays) {
    if (!Number.isInteger(day) || day < 1 || day > TOTAL_DAYS) {
      return false;
    }
  }

  return true;
}

function loadState() {
  let raw = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.warn("localStorage nicht lesbar:", error);
    return createInitialState();
  }

  if (!raw) {
    return createInitialState();
  }

  try {
    const parsed = JSON.parse(raw);
    if (!isValidState(parsed)) {
      console.warn("Gespeicherter Zustand ungültig — setze zurück.");
      return createInitialState();
    }
    return parsed;
  } catch (error) {
    console.warn("Gespeicherter Zustand nicht lesbar — setze zurück.", error);
    return createInitialState();
  }
}

function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Zustand konnte nicht gespeichert werden:", error);
  }
}

function clearState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Zustand konnte nicht gelöscht werden:", error);
  }
}
