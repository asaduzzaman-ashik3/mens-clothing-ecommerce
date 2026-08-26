'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroBanner from '@/components/home/HeroBanner';
import CategorySection from '@/components/home/CategorySection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import SaleProducts from '@/components/home/SaleProducts';
import NewArrivals from '@/components/home/NewArrivals';
import bannersData from '@/data/banners.json';
import mobileBannersData from '@/data/mobileBanners.json';
import saleBannersData from '@/data/saleBanners.json';
import type { Product } from '@/types/product';
import type { Category } from '@/types/category';
import Image from 'next/image';

interface HomeClientProps {
  featuredProducts: Product[];
  newArrivals: Product[];
  saleProducts: Product[];
  categories: Category[];
}

export default function HomeClient({
  featuredProducts,
  newArrivals,
  saleProducts,
  categories,
}: HomeClientProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Short timeout to guarantee Swiper / image loading is initiated
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'var(--color-bg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Image
              src="/images/logo/company-logo.png"
              alt="HYPER TOUCH"
              width={160}
              height={48}
              style={{ objectFit: 'contain', height: '44px', width: 'auto' }}
              priority
              unoptimized
            />
          </div>
          
          {/* Progress bar */}
          <div
            style={{
              width: '180px',
              height: '4px',
              background: 'var(--color-border)',
              borderRadius: 'var(--radius-full)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div
              className="loader-progress"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: '100%',
                width: '100%',
                background: 'linear-gradient(90deg, var(--color-primary), var(--color-primary-dark))',
                borderRadius: 'var(--radius-full)',
              }}
            />
          </div>

          <style>{`
            @keyframes loadingProgress {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(100%); }
            }
            .loader-progress {
              animation: loadingProgress 1.4s infinite ease-in-out;
            }
          `}</style>
        </div>
      )}

      <div
        style={{
          opacity: loading ? 0 : 1,
          visibility: loading ? 'hidden' : 'visible',
          transition: 'opacity 0.4s ease-out, visibility 0.4s ease-out',
        }}
      >
        <Navbar />
        <main>
          {/* Hero Banner (Desktop: 4:1, Mobile: 4:3 Carousel) */}
          <HeroBanner banners={bannersData} mobileBanners={mobileBannersData} />

          {/* Categories */}
          <CategorySection categories={categories} />

          {/* Featured Products */}
          <FeaturedProducts products={featuredProducts} />

          {/* Flash Sale — banner carousel + product carousel merged */}
          <SaleProducts products={saleProducts} banners={saleBannersData} />

          {/* New Arrivals */}
          <NewArrivals products={newArrivals} />
        </main>
        <Footer />
      </div>
    </>
  );
}
