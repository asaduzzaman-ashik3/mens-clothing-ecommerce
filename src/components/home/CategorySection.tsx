'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { Category } from '@/types/category';
import { ROUTES } from '@/constants/routes';

interface CategorySectionProps {
  categories: Category[];
}

export default function CategorySection({ categories }: CategorySectionProps) {
  const featured = categories.filter((c) => c.isFeatured);

  return (
    <section className="section" style={{ background: 'var(--color-bg)', padding: '24px 0 16px' }}>
      <div className="container">
        {/* Section Header with View All Button */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', gap: '12px', flexWrap: 'wrap' }}>
          <h2 className="section-title" style={{ textAlign: 'left', margin: 0 }}>Shop By Category</h2>
          <Link href={ROUTES.PRODUCTS} className="section-view-all-btn">
            View All <ArrowRight size={15} />
          </Link>
        </div>

        {/* Category Grid - 3 cards per row on mobile, 4 on tablet, 7 on desktop */}
        <div className="category-grid">
          {featured.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              style={{ textDecoration: 'none', display: 'block', height: '100%' }}
            >
              <div className="shop-category-card">
                {/* Image Container with Studio Background */}
                <div className="shop-category-img-box">
                  {category.image ? (
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      quality={90}
                      loading="lazy"
                      unoptimized={category.image.startsWith('http')}
                      sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 180px"
                      className="shop-category-img"
                    />
                  ) : (
                    <div style={{ width: '100%', height: '100%', background: '#F3EFE9' }} />
                  )}
                </div>

                {/* Bottom Content */}
                <div className="shop-category-info">
                  <h3 className="shop-category-name">
                    {category.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        .category-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        @media (min-width: 640px) {
          .category-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 14px;
          }
        }

        @media (min-width: 1024px) {
          .category-grid {
            grid-template-columns: repeat(6, 1fr);
            gap: 16px;
          }
        }

        .shop-category-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .shop-category-card:hover {
          box-shadow: var(--shadow-md);
          border-color: var(--color-primary);
          transform: translateY(-2px);
        }

        .shop-category-img-box {
          position: relative;
          aspect-ratio: 1 / 1;
          width: 100%;
          background: #F4F1EA;
          overflow: hidden;
          padding: 8px;
        }

        @media (min-width: 640px) {
          .shop-category-img-box {
            padding: 12px;
          }
        }

        .shop-category-img {
          object-fit: contain !important;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .shop-category-card:hover .shop-category-img {
          transform: scale(1.06);
        }

        .shop-category-info {
          padding: 10px 6px 12px;
          text-align: center;
          background: var(--color-surface);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 3px;
          flex: 1;
        }

        @media (min-width: 640px) {
          .shop-category-info {
            padding: 12px 8px 14px;
          }
        }

        .shop-category-name {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.03em;
          color: var(--color-text-primary);
          text-transform: uppercase;
          margin: 0;
          font-family: var(--font-display);
          line-height: 1.2;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 100%;
        }

        @media (min-width: 480px) {
          .shop-category-name {
            font-size: 13px;
          }
        }

        @media (min-width: 640px) {
          .shop-category-name {
            font-size: 14px;
            letter-spacing: 0.04em;
            white-space: normal;
          }
        }
      `}</style>
    </section>
  );
}
