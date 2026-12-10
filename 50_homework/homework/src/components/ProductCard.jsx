import { memo } from "react";

function ProductCard({ product, onToggleFavorite, isFavorite }) {
  console.log(`Рендер картки: ${product.name}`);

  return (
    <article className="product-card">
      <div className="product-icon">📦</div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.category}</p>
        <strong>{product.price.toLocaleString("uk-UA")} грн</strong>
      </div>

      <button
        className={isFavorite ? "favorite active" : "favorite"}
        onClick={() => onToggleFavorite(product.id)}
      >
        {isFavorite ? "♥ Обране" : "♡ В обране"}
      </button>
    </article>
  );
}

// React.memo пропускає повторний рендер,
// якщо props компонента не змінилися.
export default memo(ProductCard);
