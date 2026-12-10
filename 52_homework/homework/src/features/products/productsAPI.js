const API_URL = "https://dummyjson.com/products";

export const fetchProductsAPI = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Помилка завантаження товарів: ${response.status}`);
  }

  const data = await response.json();

  return data.products;
};
