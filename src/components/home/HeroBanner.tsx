'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  image: string;
  isActive: boolean;
  order: number;
}

export interface SideBanner {
  id?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  image: string;
  alt?: string;
}

interface HeroBannerProps {
  banners: Banner[];
  mobileBanners?: Banner[];
}

export default function HeroBanner({ banners, mobileBanners }: HeroBannerProps) {
  const activeBanners = banners.filter((b) => b.isActive).sort((a, b) => a.order - b.order);
  const activeMobileList = (mobileBanners || []).filter((b) => b.isActive).sort((a, b) => a.order - b.order);

  if (!activeBanners.length && !activeMobileList.length) return null;

  return (
    <section className="hero-section" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        {/* ── 1. Desktop Hero Carousel Slider (Visible on >= 768px) ── */}
        <div className="hero-slider-wrapper hero-desktop-slider">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={0}
            slidesPerView={1}
            loop={activeBanners.length > 1}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              nextEl: '.hero-desktop-next',
              prevEl: '.hero-desktop-prev',
            }}
            pagination={{
              clickable: true,
              el: '.hero-desktop-pagination',
            }}
            className="hero-swiper"
            style={{ width: '100%', height: '100%' }}
          >
            {activeBanners.map((banner) => (
              <SwiperSlide key={banner.id} style={{ position: 'relative', width: '100%', height: '100%' }}>
                <Link href={banner.ctaLink || '/products'} style={{ display: 'block', width: '100%', height: '100%', position: 'relative' }}>
                  <Image
                    src={banner.image}
                    alt={banner.title}
                    fill
                    priority
                    unoptimized={banner.image.startsWith('/images/')}
                    quality={95}
                    className="hero-banner-img"
                    sizes="(max-width: 1440px) 100vw, 1440px"
                  />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Dot Pagination for Desktop */}
          {activeBanners.length > 1 && (
            <div className="hero-pagination hero-desktop-pagination" />
          )}

          {/* Navigation Arrows for Desktop */}
          {activeBanners.length > 1 && (
            <>
              <button
                className="hero-prev hero-desktop-prev"
                aria-label="Previous Slide"
              >
                <ArrowLeft size={18} strokeWidth={2.8} />
              </button>
              <button
                className="hero-next hero-desktop-next"
                aria-label="Next Slide"
              >
                <ArrowRight size={18} strokeWidth={2.8} />
              </button>
            </>
          )}
        </div>

        {/* ── 2. Mobile Hero Carousel Slider (Visible on < 768px) ── */}
        <div className="hero-slider-wrapper hero-mobile-slider">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={0}
            slidesPerView={1}
            loop={activeMobileList.length > 1}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              el: '.hero-mobile-pagination',
            }}
            className="hero-swiper"
            style={{ width: '100%', height: '100%' }}
          >
            {(activeMobileList.length > 0 ? activeMobileList : activeBanners).map((banner) => (
              <SwiperSlide key={banner.id} style={{ position: 'relative', width: '100%', height: '100%' }}>
                <Link href={banner.ctaLink || '/products'} style={{ display: 'block', width: '100%', height: '100%', position: 'relative' }}>
                  <Image
                    src={banner.image}
                    alt={banner.title}
                    fill
                    priority
                    unoptimized={banner.image.startsWith('/images/')}
                    quality={95}
                    className="hero-banner-img"
                    sizes="100vw"
                  />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Dot Pagination for Mobile */}
          {(activeMobileList.length > 1 || (activeMobileList.length === 0 && activeBanners.length > 1)) && (
            <div className="hero-pagination hero-mobile-pagination" />
          )}
        </div>
      </div>

      <style>{`
        /* Hero section */
        .hero-section {
          padding: 16px 0 8px;
        }
        @media (max-width: 767px) {
          .hero-section {
            padding: 12px 0 6px;
          }
        }

        /* Desktop vs Mobile Carousel visibility & Aspect Ratios */
        @media (min-width: 768px) {
          .hero-desktop-slider {
            display: block !important;
            aspect-ratio: 3.5 / 1;
          }
          .hero-mobile-slider {
            display: none !important;
          }
        }

        @media (min-width: 768px) and (max-width: 1024px) {
          .hero-desktop-slider {
            aspect-ratio: 3 / 1;
          }
        }

        @media (max-width: 767px) {
          .hero-desktop-slider {
            display: none !important;
          }
          .hero-mobile-slider {
            display: block !important;
            aspect-ratio: 4 / 3;
          }
        }

        /* Base Slider Wrapper */
        .hero-slider-wrapper {
          position: relative;
          width: 100%;
          border-radius: var(--radius-sm);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          background: var(--color-bg-secondary);
        }

        /* Image cover */
        .hero-banner-img {
          object-fit: cover;
          object-position: center center;
        }

        /* Navigation Arrows — Sharp Rectangular (Rounded 0) */
        .hero-prev, .hero-next {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 44px;
          height: 34px;
          background: #ffffff;
          color: var(--color-primary);
          border: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          opacity: 0;
          pointer-events: none;
          transition: all 0.25s ease;
          border-radius: 0;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
        }

        /* Visible only when the carousel slider is hovered */
        .hero-slider-wrapper:hover .hero-prev,
        .hero-slider-wrapper:hover .hero-next {
          opacity: 1;
          pointer-events: auto;
        }

        .hero-prev {
          left: 0;
          border-left: none;
          border-radius: 0;
        }

        .hero-next {
          right: 0;
          border-right: none;
          border-radius: 0;
        }

        /* On button hover: primary background and white icon */
        .hero-prev:hover, .hero-next:hover {
          background: var(--color-primary) !important;
          color: #ffffff !important;
          border-color: var(--color-primary) !important;
          box-shadow: var(--shadow-primary) !important;
        }

        .hero-prev:active, .hero-next:active {
          transform: translateY(-50%) scale(0.95);
        }

        @media (max-width: 767px) {
          .hero-prev, .hero-next {
            display: none !important;
          }
        }

        /* Hero Pagination Dots INSIDE Slider — Balanced Bottom-Left Alignment */
        .hero-slider-wrapper .hero-pagination,
        .hero-slider-wrapper .swiper-pagination,
        .hero-slider-wrapper .swiper-pagination.hero-pagination,
        .hero-slider-wrapper .swiper-pagination-bullets.swiper-pagination-horizontal {
          position: absolute !important;
          bottom: 24px !important;
          left: 28px !important;
          right: auto !important;
          top: auto !important;
          transform: none !important;
          z-index: 10 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: flex-start !important;
          gap: 6px !important;
          pointer-events: auto !important;
          width: auto !important;
          margin: 0 !important;
          padding: 0 !important;
        }

        .hero-slider-wrapper .hero-pagination .swiper-pagination-bullet {
          width: 8px !important;
          height: 8px !important;
          background: #ffffff !important;
          border: none !important;
          border-radius: 50% !important;
          opacity: 0.75 !important;
          margin: 0 3px !important;
          transition: background 0.3s ease, opacity 0.2s ease, transform 0.2s ease !important;
          cursor: pointer !important;
          display: inline-block !important;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35) !important;
        }

        .hero-slider-wrapper .hero-pagination .swiper-pagination-bullet-active {
          background: var(--color-primary) !important;
          border: none !important;
          opacity: 1 !important;
          width: 8px !important;
          height: 8px !important;
          border-radius: 50% !important;
          transform: scale(1.2) !important;
          box-shadow: var(--shadow-primary) !important;
        }

        @media (max-width: 1024px) {
          .hero-slider-wrapper .hero-pagination,
          .hero-slider-wrapper .swiper-pagination,
          .hero-slider-wrapper .swiper-pagination.hero-pagination,
          .hero-slider-wrapper .swiper-pagination-bullets.swiper-pagination-horizontal {
            bottom: 20px !important;
            left: 24px !important;
          }
        }

        @media (max-width: 767px) {
          .hero-slider-wrapper .hero-pagination,
          .hero-slider-wrapper .swiper-pagination,
          .hero-slider-wrapper .swiper-pagination.hero-pagination,
          .hero-slider-wrapper .swiper-pagination-bullets.swiper-pagination-horizontal {
            bottom: 18px !important;
            left: 20px !important;
          }
        }

        @media (max-width: 480px) {
          .hero-slider-wrapper .hero-pagination,
          .hero-slider-wrapper .swiper-pagination,
          .hero-slider-wrapper .swiper-pagination.hero-pagination,
          .hero-slider-wrapper .swiper-pagination-bullets.swiper-pagination-horizontal {
            bottom: 14px !important;
            left: 16px !important;
          }
          .hero-slider-wrapper .hero-pagination .swiper-pagination-bullet {
            width: 7px !important;
            height: 7px !important;
            margin: 0 2.5px !important;
          }
          .hero-slider-wrapper .hero-pagination .swiper-pagination-bullet-active {
            width: 7px !important;
            height: 7px !important;
          }
        }
      `}</style>
    </section>
  );
}

