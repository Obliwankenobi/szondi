export default function StartScreen({ onStart, historyCount }) {
  return (
    <div className="screen">
      <h1>Тест Сонди</h1>
      <p className="lead">
        Вам будет предъявлено <b>6 серий</b> по <b>8 портретов</b>.
        В каждой серии нужно выбрать <b>2 наиболее симпатичных</b> и
        <b> 2 наименее приятных</b> лица.
      </p>
      <p className="note">
        ⚠️ Это образовательный инструмент. Результат не является
        клиническим заключением.
      </p>
      <button className="btn-primary" onClick={onStart}>
        Начать тест
      </button>
      {historyCount > 0 && (
        <p className="note">Сохранённых результатов: {historyCount}</p>
      )}
    </div>
  );
}