/**
 * Подсчет «профиля реакций» теста Сонди.
 *
 * Правила формирования реакции по фактору (суммарно по 6 сериям):
 *  '+'  — plus >= 2 и minus <= 1
 *  '-'  — minus >= 2 и plus <= 1
 *  '±'  — plus >= 2 и minus >= 2
 *  '0'  — во всех остальных случаях (plus <= 1 и minus <= 1)
 *
 * Дополнительно вычисляется «напряжение влечения» (tension):
 *  tension = plus - minus   (диапазон -6..+6)
 */

import { FACTORS } from '../data/szondiSeries.js';

/**
 * @typedef {Object} SeriesResponse
 * @property {number}   seriesIndex
 * @property {number[]} likedIds
 * @property {number[]} dislikedIds
 */

/**
 * @typedef {Object} FactorStats
 * @property {number} plus
 * @property {number} minus
 * @property {number} tension
 * @property {'+'|'-'|'0'|'±'} reaction
 */

/**
 * @param {SeriesResponse[]} responses
 * @param {Array<{seriesIndex:number, portraits:Array<{id:number, factor:string}>}>} series
 * @returns {Record<string, FactorStats>}
 */
export function calculateProfile(responses, series) {
  /** @type {Record<string, {plus:number, minus:number}>} */
  const raw = Object.fromEntries(
    FACTORS.map((f) => [f, { plus: 0, minus: 0 }])
  );

  // 1. Сбор сырых выборов
  for (const response of responses) {
    const currentSeries = series.find(
      (s) => s.seriesIndex === response.seriesIndex
    );
    if (!currentSeries) continue;

    for (const id of response.likedIds) {
      const portrait = currentSeries.portraits.find((p) => p.id === id);
      if (portrait) raw[portrait.factor].plus++;
    }
    for (const id of response.dislikedIds) {
      const portrait = currentSeries.portraits.find((p) => p.id === id);
      if (portrait) raw[portrait.factor].minus++;
    }
  }

  // 2. Преобразование в итоговые реакции + напряжения
  /** @type {Record<string, FactorStats>} */
  const profile = {};
  for (const factor of FACTORS) {
    const { plus, minus } = raw[factor];
    let reaction = '0';

    if (plus >= 2 && minus <= 1) reaction = '+';
    else if (minus >= 2 && plus <= 1) reaction = '-';
    else if (plus >= 2 && minus >= 2) reaction = '±';

    profile[factor] = {
      plus,
      minus,
      tension: plus - minus,
      reaction,
    };
  }

  return profile;
}

/**
 * Валидация ответа для одной серии: ровно 2 «+», ровно 2 «-», без пересечений.
 * @param {SeriesResponse} response
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateSeriesResponse(response) {
  const errors = [];
  if (response.likedIds.length !== 2) {
    errors.push('Нужно выбрать ровно 2 приятных портрета.');
  }
  if (response.dislikedIds.length !== 2) {
    errors.push('Нужно выбрать ровно 2 неприятных портрета.');
  }
  const overlap = response.likedIds.filter((id) =>
    response.dislikedIds.includes(id)
  );
  if (overlap.length > 0) {
    errors.push('Портрет не может быть одновременно «+» и «-».');
  }
  return { valid: errors.length === 0, errors };
}