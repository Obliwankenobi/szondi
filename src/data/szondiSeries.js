/**
 * Стимульный материал теста Сонди.
 *
 * 6 серий × 8 портретов = 48 уникальных стимулов.
 * Каждая серия содержит по одному портрету каждого из 8 факторов.
 */

export const FACTORS = ['h', 's', 'e', 'hy', 'k', 'p', 'd', 'm'];

export const FACTOR_LABELS = {
  h:  'Эрос (любовь, нежность)',
  s:  'Танатос (агрессия, доминирование)',
  e:  'Этика (эпилептоидные черты)',
  hy: 'Истерия',
  k:  'Кататония (Я-структура)',
  p:  'Паранойя',
  d:  'Депрессия',
  m:  'Мания',
};

/** Порядок предъявления внутри серии (фиксированный псевдослучайный). */
const ORDER_BY_SERIES = [
  ['h', 's', 'e', 'hy', 'k', 'p', 'd', 'm'],
  ['p', 'd', 'm', 'h', 's', 'e', 'hy', 'k'],
  ['e', 'hy', 'k', 'p', 'd', 'm', 'h', 's'],
  ['d', 'm', 'h', 's', 'e', 'hy', 'k', 'p'],
  ['k', 'p', 'd', 'm', 'h', 's', 'e', 'hy'],
  ['m', 'h', 's', 'e', 'hy', 'k', 'p', 'd'],
];

function buildSeries() {
  return ORDER_BY_SERIES.map((order, sIdx) => {
    const seriesNumber = sIdx + 1;
    return {
      seriesIndex: sIdx,
      portraits: order.map((factor, pos) => ({
        id: seriesNumber * 100 + pos + 1,          // 101..108, 201..208, ...
        factor,
        image: `/portraits/s${seriesNumber}_${factor}.jpg`,
        label: FACTOR_LABELS[factor],
      })),
    };
  });
}

export const SZONDI_SERIES = buildSeries();
export const SERIES_COUNT = SZONDI_SERIES.length;