/**
 * Построение текстовой интерпретации профиля.
 */

import {
  FACTOR_INTERPRETATIONS,
  VECTOR_INTERPRETATIONS,
  VECTOR_PAIRS,
} from '../data/interpretations.js';
import { FACTOR_LABELS } from '../data/szondiSeries.js';

/**
 * @param {Record<string, {plus:number, minus:number, tension:number, reaction:string}>} profile
 * @returns {{
 *   factors: Array<{ code:string, label:string, reaction:string, tension:number, text:string }>,
 *   vectors: Array<{ code:string, name:string, description:string, text:string }>
 * }}
 */
export function interpretProfile(profile) {
  // 1. Интерпретация по отдельным факторам
  const factors = Object.entries(profile).map(([code, stats]) => ({
    code,
    label: FACTOR_LABELS[code] ?? code,
    reaction: stats.reaction,
    tension: stats.tension,
    text: FACTOR_INTERPRETATIONS[code]?.[stats.reaction] ?? '',
  }));

  // 2. Интерпретация по векторам
  const vectors = VECTOR_PAIRS.map(({ code, factors: pair }) => {
    const [f1, f2] = pair;
    const r1 = profile[f1].reaction;
    const r2 = profile[f2].reaction;

    // Собираем ключ: «++», «+-», «±+», «-±» и т.п.
    const key = `${r1}${r2}`;
    const meta = VECTOR_INTERPRETATIONS[code];
    const text = meta?.codes?.[key] ?? '';

    return {
      code,
      name: meta?.name ?? code,
      description: meta?.description ?? '',
      text,
    };
  });

  return { factors, vectors };
}