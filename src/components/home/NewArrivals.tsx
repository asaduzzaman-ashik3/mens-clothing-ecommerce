'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/types/product';
import ProductCarousel from '@/components/product/ProductCarousel';
import { ROUTES } from '@/constants/routes';

interface NewArrivalsProps {
  products: Product[];
}

export default function NewArrivals({ products }: NewArrivalsProps) {
  return (
    <section className="section" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', gap: '12px', flexWrap: 'wrap' }}>
          <h2 className="section-title" style={{ textAlign: 'left', margin: 0 }}>New Arrivals</h2>
          <Link href={`${ROUTES.PRODUCTS}?filter=new`} className="section-view-all-btn">
            View All <ArrowRight size={15} />
          </Link>
        </div>
        <ProductCarousel products={products} carouselId="new-arrivals" />
      </div>
    </section>
  );
}
