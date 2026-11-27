function StatelessComponent({ count, onIncrease, onDecrease, onReset }) {
  return (
    <section className="counter">
      <h2>Лічильник</h2>

      <div className="counter-value">{count}</div>

      <div className="counter-buttons">
        <button onClick={onDecrease}>Зменшити</button>
        <button onClick={onIncrease}>Збільшити</button>
        <button onClick={onReset}>Скинути</button>
      </div>
    </section>
  );
}

export default StatelessComponent;
