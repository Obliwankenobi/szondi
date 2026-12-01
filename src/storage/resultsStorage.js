/**
 * Хранение результатов в localStorage.
 * Можно заменить на IndexedDB или бэкенд — интерфейс модуля останется тем же.
 */

const KEY = 'szondiTestResults';

/**
 * @typedef {Object} SavedResult
 * @property {string}   id
 * @property {string}   createdAt
 * @property {Object}   profile
 * @property {Object}   interpretation
 * @property {Array}    responses
 */

/** @returns {SavedResult[]} */
export function loadAllResults() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/** @param {SavedResult} result */
export function saveResult(result) {
  const all = loadAllResults();
  all.push(result);
  localStorage.setItem(KEY, JSON.stringify(all));
}

/** @param {string} id */
export function deleteResult(id) {
  const all = loadAllResults().filter((r) => r.id !== id);
  localStorage.setItem(KEY, JSON.stringify(all));
}

export function clearAllResults() {
  localStorage.removeItem(KEY);
}

/**
 * Фабрика результата.
 * @param {Object} params
 * @param {Object} params.profile
 * @param {Object} params.interpretation
 * @param {Array}  params.responses
 * @returns {SavedResult}
 */
export function buildResult({ profile, interpretation, responses }) {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    profile,
    interpretation,
    responses,
  };
}