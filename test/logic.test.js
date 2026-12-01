import { describe, it, expect } from 'vitest';
import { calculateProfile, validateSeriesResponse } from '../src/logic/calculateProfile.js';
import { SZONDI_SERIES } from '../src/data/szondiSeries.js';
import { interpretProfile } from '../src/logic/interpretProfile.js';

describe('validateSeriesResponse', () => {
  it('принимает корректный ответ', () => {
    expect(validateSeriesResponse({
      seriesIndex: 0, likedIds: [101, 102], dislikedIds: [103, 104],
    }).valid).toBe(true);
  });
  it('отклоняет пересечение', () => {
    expect(validateSeriesResponse({
      seriesIndex: 0, likedIds: [101, 102], dislikedIds: [102, 104],
    }).valid).toBe(false);
  });
});

describe('calculateProfile', () => {
  it('формирует реакцию "+" при plus >= 2 и minus <= 1', () => {
    // Выбираем h «+» трижды, h «−» ни разу
    const responses = [
      { seriesIndex: 0, likedIds: [101], dislikedIds: [102, 103] },
      { seriesIndex: 1, likedIds: [208], dislikedIds: [202, 203] }, // h во 2-й серии
      { seriesIndex: 2, likedIds: [307], dislikedIds: [303, 304] }, // h в 3-й серии
    ];
    const profile = calculateProfile(responses, SZONDI_SERIES);
    expect(profile.h.reaction).toBe('+');
    expect(profile.h.plus).toBe(3);
    expect(profile.h.minus).toBe(0);
    expect(profile.h.tension).toBe(3);
  });

  it('формирует "±" при plus >= 2 и minus >= 2', () => {
    const responses = [
      { seriesIndex: 0, likedIds: [101], dislikedIds: [108, 107] },
      { seriesIndex: 1, likedIds: [208], dislikedIds: [207, 206] },
      // h «−» ещё: серия 2
      { seriesIndex: 2, likedIds: [], dislikedIds: [307, 306] },
    ];
    // По h: plus = 2 (101, 208), minus = 2 (307, 308? — нет 308 в серии 3)
    // Пересоберём корректно:
    const responses2 = [
      { seriesIndex: 0, likedIds: [101, 102], dislikedIds: [108, 107] },
      { seriesIndex: 1, likedIds: [208, 201], dislikedIds: [207, 206] },
      { seriesIndex: 2, likedIds: [303, 304], dislikedIds: [307, 308] },
    ];
    // h: liked 101 (+1), 208 (+1) = +2; disliked 108 (-1), 207 (-1) = -2
    const profile = calculateProfile(responses2, SZONDI_SERIES);
    expect(profile.h.reaction).toBe('±');
  });
});

describe('interpretProfile', () => {
  it('возвращает 8 факторов и 4 вектора', () => {
    const emptyResponses = [];
    const profile = calculateProfile(emptyResponses, SZONDI_SERIES);
    const interpretation = interpretProfile(profile);
    expect(interpretation.factors).toHaveLength(8);
    expect(interpretation.vectors).toHaveLength(4);
    interpretation.factors.forEach((f) => expect(f.reaction).toBe('0'));
  });
});