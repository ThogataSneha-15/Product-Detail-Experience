const BASE_URL = 'https://dummyjson.com';
const USD_TO_INR = 83;

function convertProductPrice(product) {
  if (!product) return null;
  return {
    ...product,
    price: Math.round(product.price * USD_TO_INR)
  };
}

/**
 * Fetches details of a single product by ID.
 * @param {string|number} id
 * @returns {Promise<Object>} The product details
 */
export async function getProductDetails(id) {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch product (Status: ${response.status})`);
    }
    const data = await response.json();
    return convertProductPrice(data);
  } catch (error) {
    console.error('Error fetching product details:', error);
    throw error;
  }
}

/**
 * Fetches products in the same category, excluding the current product ID.
 * @param {string} category
 * @param {number} excludeId
 * @returns {Promise<Array>} List of related products
 */
export async function getRelatedProducts(category, excludeId) {
  try {
    const response = await fetch(`${BASE_URL}/products/category/${category}?limit=5`);
    if (!response.ok) {
      throw new Error(`Failed to fetch related products (Status: ${response.status})`);
    }
    const data = await response.json();
    const products = (data.products || []).filter(item => item.id !== Number(excludeId));
    return products.map(convertProductPrice);
  } catch (error) {
    console.error('Error fetching related products:', error);
    return []; // Return empty array on failure so it doesn't break the main page
  }
}

/**
 * Search products by query term.
 * @param {string} query
 * @returns {Promise<Array>} List of matching products
 */
export async function searchProducts(query) {
  try {
    const response = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) {
      throw new Error(`Failed to search products (Status: ${response.status})`);
    }
    const data = await response.json();
    const products = data.products || [];
    return products.map(convertProductPrice);
  } catch (error) {
    console.error('Error searching products:', error);
    throw error;
  }
}
