import { fetchProducts, fetchProductBySlug, fetchFeaturedProducts, fetchNewArrivals, fetchSaleProducts, fetchProductsByCategory } from '@/lib/api';
import type { Product } from '@/types/product';

export const productService = {
  getAll: fetchProducts,
  getBySlug: fetchProductBySlug,
  getFeatured: fetchFeaturedProducts,
  getNewArrivals: fetchNewArrivals,
  getSaleProducts: fetchSaleProducts,
  getByCategory: fetchProductsByCategory,
  async search(query: string): Promise<Product[]> {
    const products = await fetchProducts();
    const q = query.toLowerCase();
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))
    );
  },
};
