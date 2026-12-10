import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    state.products.items.find((item) => item.id === Number(id))
  );

  const status = useSelector((state) => state.products.status);

  if (status === "loading") {
    return <p className="loading">Завантаження товару...</p>;
  }

  if (!product) {
    return (
      <main className="product-details">
        <h2>Товар не знайдено</h2>
        <Link to="/">Повернутися до каталогу</Link>
      </main>
    );
  }

  return (
    <main className="product-details">
      <Link to="/" className="back-link">
        ← Повернутися до каталогу
      </Link>

      <div className="product-details-card">
        <div className="product-details-image">
          <img src={product.thumbnail} alt={product.title} />
        </div>

        <div className="product-details-info">
          <span className="product-category">{product.category}</span>

          <h1>{product.title}</h1>

          <p>{product.description}</p>

          <div className="product-specifications">
            <p>
              <strong>Ціна:</strong> {product.price} $
            </p>

            <p>
              <strong>Рейтинг:</strong> {product.rating}
            </p>

            {product.brand && (
              <p>
                <strong>Бренд:</strong> {product.brand}
              </p>
            )}

            {product.stock !== undefined && (
              <p>
                <strong>У наявності:</strong> {product.stock} шт.
              </p>
            )}
          </div>

          <button
            className="add-to-cart-button"
            onClick={() => dispatch(addToCart(product))}
          >
            Додати до кошика
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
