'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Product } from '@/types/product';
import ProductCard from './ProductCard';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface ProductCarouselProps {
  products: Product[];
  carouselId: string;
}

export default function ProductCarousel({ products, carouselId }: ProductCarouselProps) {
  if (!products || products.length === 0) return null;

  const prevClass = `swiper-prev-${carouselId}`;
  const nextClass = `swiper-next-${carouselId}`;
  const paginationClass = `swiper-pagination-${carouselId}`;

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <Swiper
        modules={[Navigation, Autoplay, Pagination]}
        spaceBetween={16}
        slidesPerView={5}
        slidesPerGroup={1}
        loop={products.length > 5}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation={{
          nextEl: `.${nextClass}`,
          prevEl: `.${prevClass}`,
        }}
        pagination={{
          clickable: true,
          el: `.${paginationClass}`,
        }}
        breakpoints={{
          0: { slidesPerView: 2, spaceBetween: 10 },
          640: { slidesPerView: 2, spaceBetween: 12 },
          768: { slidesPerView: 3, spaceBetween: 14 },
          1024: { slidesPerView: 4, spaceBetween: 16 },
          1280: { slidesPerView: 5, spaceBetween: 16 },
        }}
        style={{ width: '100%', padding: '4px 0 12px' }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} style={{ height: 'auto' }}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Dot Pagination */}
      <div className={paginationClass} style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '6px',
        marginTop: '4px',
      }} />

      {/* Navigation Arrow Left */}
      <button
        className={prevClass}
        aria-label="Previous Products"
        style={{
          position: 'absolute',
          left: '-20px',
          top: '45%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: '#ffffff',
          color: 'var(--color-primary)',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
      >
        <ArrowLeft size={18} strokeWidth={2.5} />
      </button>

      {/* Navigation Arrow Right */}
      <button
        className={nextClass}
        aria-label="Next Products"
        style={{
          position: 'absolute',
          right: '-20px',
          top: '45%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: '#ffffff',
          color: 'var(--color-primary)',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
      >
        <ArrowRight size={18} strokeWidth={2.5} />
      </button>

      <style>{`
        .${prevClass}:hover, .${nextClass}:hover {
          background: var(--color-primary) !important;
          color: #ffffff !important;
          border-color: var(--color-primary) !important;
          transform: translateY(-50%) !important;
          box-shadow: var(--shadow-primary) !important;
        }
        @media (max-width: 640px) {
          .${prevClass}, .${nextClass} {
            display: none !important;
          }
        }
        /* Product Carousel Pagination Dots — Primary outline, primary fill when active */
        .${paginationClass} .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: transparent;
          border: 1.5px solid var(--color-primary);
          border-radius: 50%;
          opacity: 0.75;
          margin: 0 4px;
          transition: all 0.3s ease;
          cursor: pointer;
          display: inline-block;
        }
        .${paginationClass} .swiper-pagination-bullet-active {
          background: var(--color-primary) !important;
          border-color: var(--color-primary) !important;
          opacity: 1 !important;
          width: 20px;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}
