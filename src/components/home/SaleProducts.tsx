import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/types/product';
import ProductCarousel from '@/components/product/ProductCarousel';
import { ROUTES } from '@/constants/routes';

interface SaleBannerItem {
  id: string;
  image: string;
  alt: string;
  link: string;
  isActive: boolean;
  order: number;
}

interface SaleProductsProps {
  products: Product[];
  banners: SaleBannerItem[];
}

export default function SaleProducts({ products, banners }: SaleProductsProps) {
  const activeBanners = banners
    .filter((b) => b.isActive)
    .sort((a, b) => a.order - b.order);

  const banner = activeBanners[0];

  return (
    <section
      style={{
        background: 'var(--color-bg)',
        padding: '20px 0 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>

        {/* ── Single Flat Sale Banner Image ── */}
        {banner && (
          <div style={{ position: 'relative', width: '100%', marginBottom: '16px' }}>
            <div className="sale-banner-box">
              <Link
                href={banner.link || '/products?sale=true'}
                style={{ display: 'block', width: '100%', height: '100%', position: 'relative' }}
              >
                <Image
                  src={banner.image}
                  alt={banner.alt || 'Flat Sale Banner'}
                  fill
                  quality={95}
                  unoptimized={banner.image.startsWith('/images/')}
                  sizes="(max-width: 768px) 100vw, (max-width: 1440px) 100vw, 1440px"
                  style={{ objectFit: 'cover' }}
                  loading="lazy"
                />
              </Link>
            </div>
          </div>
        )}

        {/* ── Flat Sale Header ── */}
        <div className="sale-header">
          <h2
            className="section-title"
            style={{ textAlign: 'left', margin: 0 }}
          >
            ⚡ Flat Sale
          </h2>

          <Link href={ROUTES.SALE} className="section-view-all-btn">
            View All <ArrowRight size={15} />
          </Link>
        </div>

        {/* ── Product Carousel ── */}
        <ProductCarousel products={products} carouselId="flash-sale" />

        <div style={{ textAlign: 'center', marginTop: '18px' }}>
          <Link
            href={ROUTES.SALE}
            className="section-view-all-btn"
            style={{ minWidth: '160px' }}
          >
            View All Sale Items <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      <style>{`
        .sale-banner-box {
          border-radius: var(--radius-sm);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          background: var(--color-bg-secondary);
          position: relative;
          width: 100%;
          aspect-ratio: 3.5 / 1;
        }
        @media (max-width: 767px) {
          .sale-banner-box {
            aspect-ratio: 2.5 / 1;
          }
        }
        .sale-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
          flex-wrap: wrap;
          gap: 12px;
        }
      `}</style>
    </section>
  );
}
