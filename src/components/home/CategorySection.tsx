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
          gap: 8px;
        }

        @media (min-width: 480px) {
          .category-grid {
            gap: 12px;
          }
        }

        @media (min-width: 640px) {
          .category-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 16px;
          }
        }

        @media (min-width: 1024px) {
          .category-grid {
            grid-template-columns: repeat(7, 1fr);
            gap: 18px;
          }
        }

        .shop-category-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .shop-category-card:hover {
          box-shadow: var(--shadow-md);
          border-color: var(--color-accent);
        }

        .shop-category-img-box {
          position: relative;
          aspect-ratio: 4 / 5;
          width: 100%;
          background: var(--color-bg-secondary);
          overflow: hidden;
        }

        .shop-category-img {
          object-fit: cover;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .shop-category-card:hover .shop-category-img {
          transform: scale(1.08);
        }

        .shop-category-info {
          padding: 8px 4px 10px;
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
            padding: 14px 10px 16px;
            gap: 6px;
          }
        }

        .shop-category-name {
          font-size: 12.5px;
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
            font-size: 13.5px;
          }
        }

        @media (min-width: 640px) {
          .shop-category-name {
            font-size: 15px;
            letter-spacing: 0.05em;
            white-space: normal;
          }
        }

        .shop-category-cta {
          font-size: 10px;
          font-weight: 600;
          color: var(--color-accent);
          display: inline-flex;
          align-items: center;
          transition: color 0.2s ease;
        }

        @media (min-width: 640px) {
          .shop-category-cta {
            font-size: 12px;
          }
        }

        .shop-category-card:hover .shop-category-cta {
          color: var(--color-primary);
        }
      `}</style>
    </section>
  );
}
