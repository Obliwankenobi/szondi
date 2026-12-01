import { useMemo, useState } from 'react';
import { validateSeriesResponse } from '../logic/calculateProfile.js';
import ProgressBar from './ProgressBar.jsx';

export default function SeriesView({ series, seriesIndex, total, onComplete }) {
  const [liked, setLiked] = useState([]);
  const [disliked, setDisliked] = useState([]);
  const [error, setError] = useState('');

  const toggle = (id, list, setList, opposite, setOpposite) => {
    if (opposite.includes(id)) setOpposite(opposite.filter((x) => x !== id));
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
    setError('');
  };

  const handleLiked = (id) => {
    if (liked.length >= 2 && !liked.includes(id)) return;
    toggle(id, liked, setLiked, disliked, setDisliked);
  };
  const handleDisliked = (id) => {
    if (disliked.length >= 2 && !disliked.includes(id)) return;
    toggle(id, disliked, setDisliked, liked, setLiked);
  };

  const ready = liked.length === 2 && disliked.length === 2;

  const handleSubmit = () => {
    const response = { seriesIndex, likedIds: liked, dislikedIds: disliked };
    const { valid, errors } = validateSeriesResponse(response);
    if (!valid) {
      setError(errors.join(' '));
      return;
    }
    onComplete(response);
  };

  const grid = useMemo(() => series.portraits, [series]);

  return (
    <div className="screen">
      <ProgressBar current={seriesIndex} total={total} />
      <h2>Серия {seriesIndex + 1}</h2>
      <p className="hint">
        Выберите 2 приятных (<span className="tag tag-plus">+</span>) и
        2 неприятных (<span className="tag tag-minus">−</span>) портрета.
      </p>

      <div className="grid">
        {grid.map((p) => {
          const isLiked = liked.includes(p.id);
          const isDisliked = disliked.includes(p.id);
          const cls = isLiked ? 'liked' : isDisliked ? 'disliked' : '';
          return (
            <div key={p.id} className={`portrait ${cls}`}>
              <div className="portrait-img" data-factor={p.factor}>
                {p.factor.toUpperCase()}
              </div>
              <div className="portrait-actions">
                <button
                  className={`btn-plus ${isLiked ? 'active' : ''}`}
                  onClick={() => handleLiked(p.id)}
                  disabled={isDisliked}
                  aria-label="Приятный"
                >+</button>
                <button
                  className={`btn-minus ${isDisliked ? 'active' : ''}`}
                  onClick={() => handleDisliked(p.id)}
                  disabled={isLiked}
                  aria-label="Неприятный"
                >−</button>
              </div>
            </div>
          );
        })}
      </div>

      {error && <p className="error">{error}</p>}

      <button
        className="btn-primary"
        onClick={handleSubmit}
        disabled={!ready}
      >
        {seriesIndex + 1 < total ? 'Следующая серия' : 'Завершить тест'}
      </button>
    </div>
  );
}