import type { Product } from '@/types/product';
import type { Category } from '@/types/category';

// These are local data fetchers that simulate an API
// In production, replace with actual API calls

export async function fetchProducts(): Promise<Product[]> {
  const { default: products } = await import('@/data/products.json');
  return products as Product[];
}

export async function fetchCategories(): Promise<Category[]> {
  const { default: categories } = await import('@/data/categories.json');
  return categories as Category[];
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const products = await fetchProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function fetchProductsByCategory(categorySlug: string): Promise<Product[]> {
  const products = await fetchProducts();
  return products.filter((p) => p.categorySlug === categorySlug);
}

export async function fetchFeaturedProducts(): Promise<Product[]> {
  const products = await fetchProducts();
  return products.filter((p) => p.isFeatured);
}

export async function fetchNewArrivals(): Promise<Product[]> {
  const products = await fetchProducts();
  return products.filter((p) => p.isNewArrival);
}

export async function fetchSaleProducts(): Promise<Product[]> {
  const products = await fetchProducts();
  return products.filter((p) => p.isOnSale);
}

export async function fetchCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await fetchCategories();
  return categories.find((c) => c.slug === slug) ?? null;
}
