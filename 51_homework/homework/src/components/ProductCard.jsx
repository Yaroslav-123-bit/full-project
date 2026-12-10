import {
  FaLaptop,
  FaDesktop,
  FaKeyboard,
  FaMouse,
  FaHeadphones,
  FaShoppingCart,
} from "react-icons/fa";

const productIcons = {
  laptop: FaLaptop,
  monitor: FaDesktop,
  keyboard: FaKeyboard,
  mouse: FaMouse,
  headphones: FaHeadphones,
};

function ProductCard({ product, onAddToCart }) {
  const Icon = productIcons[product.icon] || FaShoppingCart;

  return (
    <article className="product-card">
      <div className="product-icon">
        <Icon />
      </div>

      <div className="product-details">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <div className="product-footer">
          <strong>{product.price.toLocaleString("uk-UA")} грн</strong>
          <span>Залишок: {product.stock}</span>
        </div>

        <button
          className="add-button"
          onClick={() => onAddToCart(product)}
          disabled={product.stock === 0}
        >
          <FaShoppingCart />
          Додати до кошика
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
