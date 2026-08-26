import { Suspense } from 'react';
import { fetchProducts, fetchCategories } from '@/lib/api';
import ProductsClient from './ProductsClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Products',
  description: 'Browse our complete collection of premium products.',
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()]);

  return (
    <div className="section-sm">
      <div className="container">
        <Suspense fallback={<div className="skeleton" style={{ height: '400px', width: '100%', borderRadius: 'var(--radius-lg)' }} />}>
          <ProductsClient products={products} categories={categories} />
        </Suspense>
      </div>
    </div>
  );
}
