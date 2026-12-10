import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  selectCartCount,
  selectCartTotal,
} from "../features/cart/cartSlice";

import { addOrder } from "../features/orders/ordersSlice";

function Cart() {
  const dispatch = useDispatch();

  const items = useSelector((state) => state.cart.items);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const user = useSelector((state) => state.auth.user);

  const [showCheckout, setShowCheckout] = useState(false);
  const [message, setMessage] = useState("");

  const [customer, setCustomer] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    city: "",
    address: "",
  });

  const handleCustomerChange = (event) => {
    const { name, value } = event.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleCheckout = (event) => {
    event.preventDefault();
    setMessage("");

    if (!user) {
      setMessage("Для оформлення замовлення увійдіть в акаунт.");
      return;
    }

    if (items.length === 0) {
      setMessage("Ваш кошик порожній.");
      return;
    }

    dispatch(
      addOrder({
        items: items.map((item) => ({
          id: item.id,
          title: item.title,
          price: item.price,
          thumbnail: item.thumbnail,
          quantity: item.quantity,
        })),
        total,
        customer: {
          name: customer.name.trim(),
          email: customer.email.trim(),
          phone: customer.phone.trim(),
          city: customer.city.trim(),
          address: customer.address.trim(),
        },
      })
    );

    dispatch(clearCart());

    setShowCheckout(false);
    setCustomer({
      name: user.name || "",
      email: user.email || "",
      phone: "",
      city: "",
      address: "",
    });

    setMessage("Замовлення успішно оформлено!");
  };

  return (
    <section className="cart" id="cart">
      <h2>Кошик ({count})</h2>

      {items.length === 0 ? (
        <p>Ваш кошик поки порожній.</p>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />

                <div className="cart-item-info">
                  <h3>{item.title}</h3>
                  <p>{item.price} $ за одиницю</p>

                  <div className="quantity-controls">
                    <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => dispatch(increaseQuantity(item.id))}>
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <strong>{(item.price * item.quantity).toFixed(2)} $</strong>

                  <button
                    className="remove-button"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Видалити
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Разом: {total.toFixed(2)} $</h3>

            <div className="cart-summary-actions">
              <button
                className="checkout-button"
                onClick={() => {
                  if (!user) {
                    setMessage("Для оформлення замовлення увійдіть в акаунт.");
                    return;
                  }

                  setMessage("");
                  setShowCheckout(true);
                }}
              >
                Оформити замовлення
              </button>

              <button
                className="clear-cart-button"
                onClick={() => {
                  dispatch(clearCart());
                  setShowCheckout(false);
                  setMessage("");
                }}
              >
                Очистити кошик
              </button>
            </div>
          </div>
        </>
      )}

      {showCheckout && items.length > 0 && (
        <div className="checkout-form-container">
          <h3>Оформлення замовлення</h3>

          <p>Заповніть контактні дані та адресу доставки.</p>

          <form onSubmit={handleCheckout} className="checkout-form">
            <label>
              Ім'я та прізвище
              <input
                name="name"
                type="text"
                value={customer.name}
                onChange={handleCustomerChange}
                placeholder="Ваше ім'я та прізвище"
                required
                minLength={2}
              />
            </label>

            <label>
              Email
              <input
                name="email"
                type="email"
                value={customer.email}
                onChange={handleCustomerChange}
                placeholder="example@gmail.com"
                required
              />
            </label>

            <label>
              Контактний телефон
              <input
                name="phone"
                type="tel"
                value={customer.phone}
                onChange={handleCustomerChange}
                placeholder="+380XXXXXXXXX"
                pattern="^\+?[0-9\s()-]{9,20}$"
                required
              />
            </label>

            <label>
              Місто
              <input
                name="city"
                type="text"
                value={customer.city}
                onChange={handleCustomerChange}
                placeholder="Ваше місто"
                required
              />
            </label>

            <label>
              Адреса доставки або відділення
              <input
                name="address"
                type="text"
                value={customer.address}
                onChange={handleCustomerChange}
                placeholder="Вулиця, будинок або номер відділення"
                required
              />
            </label>

            <div className="checkout-total">
              До сплати: {total.toFixed(2)} $
            </div>

            <div className="checkout-form-actions">
              <button type="submit" className="checkout-button">
                Підтвердити замовлення
              </button>

              <button
                type="button"
                className="clear-cart-button"
                onClick={() => setShowCheckout(false)}
              >
                Скасувати
              </button>
            </div>
          </form>
        </div>
      )}

      {message && (
        <p className="checkout-message" role="status">
          {message}
        </p>
      )}
    </section>
  );
}

export default Cart;
