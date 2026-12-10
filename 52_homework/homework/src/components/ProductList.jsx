import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";
function ProductList({ products }) {
  const dispatch = useDispatch();

  if (!products.length) {
    return <p>Товарів не знайдено.</p>;
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="product-image"
          />

          <div className="product-info">
            <span className="product-category">{product.category}</span>

            <h3>{product.title}</h3>

            <Link
              to={`/products/${product.id}`}
              className="product-details-link"
            >
              Детальніше
            </Link>

            <p>{product.description}</p>

            <div className="product-footer">
              <strong>{product.price} $</strong>
              <span>Рейтинг: {product.rating}</span>
            </div>

            <button
              className="add-to-cart-button"
              onClick={() => dispatch(addToCart(product))}
            >
              До кошика
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ProductList;
