import { FaTrash, FaShoppingCart } from "react-icons/fa";

function Cart({ items, onRemove, onClose }) {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-overlay">
      <section className="cart-panel">
        <div className="cart-header">
          <h2>
            <FaShoppingCart /> Кошик
          </h2>

          <button className="close-button" onClick={onClose}>
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <p className="empty-message">Ваш кошик поки порожній.</p>
        ) : (
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>
                    {item.price.toLocaleString("uk-UA")} грн × {item.quantity}
                  </p>
                </div>

                <button
                  className="remove-button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Видалити ${item.name}`}
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="cart-total">
          <span>Загальна сума:</span>
          <strong>{total.toLocaleString("uk-UA")} грн</strong>
        </div>

        <button className="checkout-button" disabled={items.length === 0}>
          Оформити замовлення
        </button>
      </section>
    </div>
  );
}

export default Cart;
