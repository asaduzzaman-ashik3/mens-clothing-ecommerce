import type { Product } from '@/types/product';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  className?: string;
}

export default function ProductGrid({ products, className }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--color-text-muted)' }}>
        <p style={{ fontSize: '48px', marginBottom: '16px' }}>🛍️</p>
        <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--color-text-primary)', marginBottom: '8px' }}>
          No Products Found
        </h3>
        <p style={{ fontSize: '14px' }}>Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div className={`product-grid ${className ?? ''}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
