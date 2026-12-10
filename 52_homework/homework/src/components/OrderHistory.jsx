import { useDispatch, useSelector } from "react-redux";
import { clearOrders, updateOrderStatus } from "../features/orders/ordersSlice";

function OrderHistory() {
  const dispatch = useDispatch();

  const orders = useSelector((state) => state.orders.items);

  return (
    <section className="orders-section" id="orders">
      <div className="orders-header">
        <h2>Історія замовлень</h2>

        {orders.length > 0 && (
          <button
            className="clear-cart-button"
            onClick={() => dispatch(clearOrders())}
          >
            Очистити історію
          </button>
        )}
      </div>

      {orders.length === 0 ? (
        <p>У вас поки немає замовлень.</p>
      ) : (
        orders.map((order) => (
          <article className="order-card" key={order.id}>
            <div className="order-header">
              <strong>Замовлення №{order.orderNumber}</strong>
              <span>{new Date(order.date).toLocaleString("uk-UA")}</span>
            </div>

            <p>Покупець: {order.customer.name}</p>
            <p>Email: {order.customer.email}</p>

            <div className="order-products">
              {order.items.map((item) => (
                <div className="order-product" key={item.id}>
                  <img src={item.thumbnail} alt={item.title} />

                  <span>
                    {item.title} × {item.quantity}
                  </span>

                  <strong>{(item.price * item.quantity).toFixed(2)} $</strong>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <strong>Разом: {order.total.toFixed(2)} $</strong>

              <label>
                Статус:
                <select
                  value={order.status}
                  onChange={(event) =>
                    dispatch(
                      updateOrderStatus({
                        id: order.id,
                        status: event.target.value,
                      })
                    )
                  }
                >
                  <option value="Нове">Нове</option>
                  <option value="Обробляється">Обробляється</option>
                  <option value="Виконано">Виконано</option>
                </select>
              </label>
            </div>
          </article>
        ))
      )}
    </section>
  );
}

export default OrderHistory;
