import { fetchFeaturedProducts, fetchNewArrivals, fetchSaleProducts, fetchCategories } from '@/lib/api';
import HomeClient from '@/components/home/HomeClient';

export const metadata = {
  title: 'HYPER TOUCH — Premium Men’s Apparel & Accessories',
  description: 'Shop luxury men’s clothing — T-Shirts, Shirts, Jeans, Pants, Blazers, Jackets, and Trousers.',
};

export default async function HomePage() {
  const [featuredProducts, newArrivals, saleProducts, categories] = await Promise.all([
    fetchFeaturedProducts(),
    fetchNewArrivals(),
    fetchSaleProducts(),
    fetchCategories(),
  ]);

  return (
    <HomeClient
      featuredProducts={featuredProducts}
      newArrivals={newArrivals}
      saleProducts={saleProducts}
      categories={categories}
    />
  );
}
