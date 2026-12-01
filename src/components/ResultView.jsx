import { useState } from 'react';

export default function ResultView({ profile, interpretation, onRestart }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="screen">
      <h2>Результат</h2>

      <h3>Профиль реакций</h3>
      <table className="profile-table">
        <thead>
          <tr>
            <th>Фактор</th>
            <th>Реакция</th>
            <th>+</th>
            <th>−</th>
            <th>Tension</th>
          </tr>
        </thead>
        <tbody>
          {interpretation.factors.map((f) => (
            <tr key={f.code}>
              <td title={f.label}>{f.code.toUpperCase()}</td>
              <td className={`reaction reaction-${encodeReaction(f.reaction)}`}>
                {f.reaction}
              </td>
              <td>{profile[f.code].plus}</td>
              <td>{profile[f.code].minus}</td>
              <td>{f.tension > 0 ? `+${f.tension}` : f.tension}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Интерпретация по факторам</h3>
      <ul className="interpretation-list">
        {interpretation.factors.map((f) => (
          <li key={f.code}>
            <b>{f.code.toUpperCase()} ({f.reaction})</b> — {f.label}
            <p>{f.text}</p>
          </li>
        ))}
      </ul>

      <h3>Векторы</h3>
      <ul className="interpretation-list">
        {interpretation.vectors.map((v) => (
          <li key={v.code}>
            <b>{v.name}</b>
            <p>{v.description}</p>
            {v.text && <p>{v.text}</p>}
          </li>
        ))}
      </ul>

      <button className="btn-secondary" onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? 'Скрыть' : 'Показать'} сырые ответы
      </button>

      <button className="btn-primary" onClick={onRestart}>
        Пройти заново
      </button>
    </div>
  );
}

function encodeReaction(r) {
  if (r === '+') return 'plus';
  if (r === '-') return 'minus';
  if (r === '±') return 'ambivalent';
  return 'zero';
}