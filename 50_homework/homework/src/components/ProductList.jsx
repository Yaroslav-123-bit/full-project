import ProductCard from "./ProductCard";

function ProductList({ products, favorites, onToggleFavorite }) {
  if (products.length === 0) {
    return <p className="empty-message">Товарів не знайдено.</p>;
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default ProductList;
