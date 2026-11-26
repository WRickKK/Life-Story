const PREFIX = 'life-your-story:';
const memory = new Map();

let persistenceAvailable = (() => {
  try {
    const probe = `${PREFIX}probe`;
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
})();

export function isPersistenceAvailable() {
  return persistenceAvailable;
}

export function readStorage(key, fallback = null) {
  const fullKey = `${PREFIX}${key}`;
  try {
    if (persistenceAvailable) {
      const raw = window.localStorage.getItem(fullKey);
      if (raw === null) return memory.has(fullKey) ? memory.get(fullKey) : fallback;
      return JSON.parse(raw);
    }
  } catch {
    persistenceAvailable = false;
  }
  return memory.has(fullKey) ? memory.get(fullKey) : fallback;
}

export function writeStorage(key, value) {
  const fullKey = `${PREFIX}${key}`;
  memory.set(fullKey, value);
  if (!persistenceAvailable) return false;
  try {
    window.localStorage.setItem(fullKey, JSON.stringify(value));
    return true;
  } catch {
    persistenceAvailable = false;
    return false;
  }
}

export function removeStorage(key) {
  const fullKey = `${PREFIX}${key}`;
  memory.delete(fullKey);
  if (!persistenceAvailable) return false;
  try {
    window.localStorage.removeItem(fullKey);
    return true;
  } catch {
    persistenceAvailable = false;
    return false;
  }
}
