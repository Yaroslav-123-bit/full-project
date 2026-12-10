function ProductFilters({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  categories,
}) {
  return (
    <div className="product-filters">
      <input
        type="text"
        placeholder="Пошук товарів..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        value={selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        <option value="all">Усі категорії</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value)}
      >
        <option value="default">Без сортування</option>
        <option value="price-asc">Ціна: від дешевих</option>
        <option value="price-desc">Ціна: від дорогих</option>
        <option value="rating-desc">Рейтинг: від найвищого</option>
      </select>
    </div>
  );
}

export default ProductFilters;
