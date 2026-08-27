'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Check, ChevronRight, Minus, Plus, Zap, ArrowLeft, ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';
import type { Product, ProductVariant } from '@/types/product';
import { useCart } from '@/context/CartContext';
import ProductPrice from '@/components/product/ProductPrice';
import ProductRating from '@/components/product/ProductRating';
import ProductVariants from '@/components/product/ProductVariants';
import ProductCard from '@/components/product/ProductCard';
import { ROUTES } from '@/constants/routes';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const router = useRouter();
  const { cart, addToCart, removeFromCart, updateQuantity } = useCart();
  const [activeIndex, setActiveIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<{ [type: string]: ProductVariant }>({});
  const swiperRef = useRef<SwiperType | null>(null);

  const cartItem = cart.items.find((item) => item.product.id === product.id);
  const inCart = Boolean(cartItem);

  const handleVariantSelect = (variant: ProductVariant) => {
    setSelectedVariants((prev) => ({ ...prev, [variant.type]: variant }));
  };

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addToCart(product, quantity, selectedVariants);
  };

  const handleBuyNow = () => {
    if (!product.inStock) return;
    if (!cartItem) {
      addToCart(product, quantity, selectedVariants);
    }
    router.push(ROUTES.CHECKOUT);
  };

  const handleIncrement = () => {
    if (!cartItem) return;
    if (!product.stockCount || cartItem.quantity < product.stockCount) {
      updateQuantity(cartItem.id, cartItem.quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (!cartItem) return;
    if (cartItem.quantity <= 1) {
      removeFromCart(cartItem.id);
    } else {
      updateQuantity(cartItem.id, cartItem.quantity - 1);
    }
  };

  // Ensure multiple images for carousel swipe experience
  const rawImages = product.images && product.images.length > 0 ? product.images : [];
  const productImages = rawImages.length === 0
    ? [{ id: 'default-img', url: '/images/logo/company-logo.png', alt: product.name, isPrimary: true }]
    : rawImages.length === 1
    ? [
        rawImages[0],
        { id: `${rawImages[0].id}-angle-2`, url: rawImages[0].url, alt: `${product.name} - View 2`, isPrimary: false },
        { id: `${rawImages[0].id}-angle-3`, url: rawImages[0].url, alt: `${product.name} - View 3`, isPrimary: false },
      ]
    : rawImages;

  return (
    <div className="section-sm" style={{ background: 'var(--color-bg)', minHeight: '80vh' }}>
      <div className="container">
        {/* Breadcrumb */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', fontSize: '13px', color: 'var(--color-text-muted)', flexWrap: 'wrap' }}>
          <Link href={ROUTES.HOME} style={{ textDecoration: 'none', color: 'var(--color-text-muted)' }}>Home</Link>
          <ChevronRight size={14} />
          <Link href={ROUTES.PRODUCTS} style={{ textDecoration: 'none', color: 'var(--color-text-muted)' }}>Products</Link>
          <ChevronRight size={14} />
          <Link href={ROUTES.CATEGORY(product.categorySlug)} style={{ textDecoration: 'none', color: 'var(--color-text-muted)' }}>{product.category}</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--color-text-primary)', fontWeight: '600' }}>{product.name}</span>
        </nav>

        {/* Main Product Card: Gallery + Purchase Box */}
        <div className="product-main-card">
          <div className="product-detail-grid">

            {/* Swipeable Image Gallery Carousel */}
            <div className="product-gallery-container">
              <div className="product-swiper-box">
                <Swiper
                  modules={[Navigation, Pagination]}
                  spaceBetween={10}
                  slidesPerView={1}
                  loop={productImages.length > 1}
                  onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                  }}
                  onSlideChange={(swiper) => {
                    setActiveIndex(swiper.realIndex);
                  }}
                  navigation={{
                    nextEl: '.product-gallery-next',
                    prevEl: '.product-gallery-prev',
                  }}
                  pagination={{
                    clickable: true,
                    el: '.product-gallery-pagination',
                  }}
                  className="product-main-swiper"
                >
                  {productImages.map((img) => (
                    <SwiperSlide key={img.id}>
                      <div className="product-slide-img-wrap">
                        <Image
                          src={img.url}
                          alt={img.alt || product.name}
                          fill
                          priority={img === productImages[0]}
                          loading={img === productImages[0] ? undefined : 'lazy'}
                          quality={95}
                          sizes="(max-width: 768px) 100vw, 800px"
                          style={{ objectFit: 'contain' }}
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>



                {/* Nav Arrows */}
                <button className="product-gallery-prev" aria-label="Previous Image">
                  <ArrowLeft size={16} strokeWidth={2.5} />
                </button>
                <button className="product-gallery-next" aria-label="Next Image">
                  <ArrowRight size={16} strokeWidth={2.5} />
                </button>

                {/* Dots Pagination */}
                <div className="product-gallery-pagination" />
              </div>

              {/* Thumbnails below slider */}
              <div className="product-thumbnails-list">
                {productImages.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => {
                      setActiveIndex(i);
                      swiperRef.current?.slideToLoop(i);
                    }}
                    className={`product-thumb-btn ${i === activeIndex ? 'active' : ''}`}
                  >
                    <Image src={img.url} alt={img.alt || product.name} fill quality={90} sizes="120px" style={{ objectFit: 'contain' }} loading="lazy" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Purchase Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Category */}
              <Link href={ROUTES.CATEGORY(product.categorySlug)} style={{ fontSize: '12px', fontWeight: '700', color: 'var(--color-primary)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {product.category}
              </Link>

              {/* Title */}
              <h1 style={{ fontSize: 'clamp(20px, 2.2vw, 26px)', fontWeight: '800', fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)', lineHeight: 1.25, letterSpacing: '-0.02em' }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div>
                <ProductRating rating={product.rating} reviewCount={product.reviewCount} size={15} />
              </div>

              {/* Price */}
              <ProductPrice
                price={product.price}
                discountPrice={product.discountPrice}
                discountPercentage={product.discountPercentage}
                size="lg"
              />

              {/* Short Description */}
              <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                {product.shortDescription}
              </p>

              {/* Stock status */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: product.inStock ? '#22c55e' : '#ef4444', boxShadow: product.inStock ? '0 0 0 3px rgba(34,197,94,0.2)' : 'none' }} />
                <span style={{ fontSize: '13px', fontWeight: '700', color: product.inStock ? '#22c55e' : '#ef4444' }}>
                  {product.inStock ? `In Stock (${product.stockCount} available)` : 'Out of Stock'}
                </span>
              </div>

              {/* Divider */}
              <div className="divider" />

              {/* Variants */}
              {product.variants && product.variants.length > 0 && (
                <>
                  <ProductVariants
                    variants={product.variants}
                    onSelect={handleVariantSelect}
                    selectedVariants={selectedVariants}
                  />
                  <div className="divider" />
                </>
              )}

              {/* Quantity Selector (when not in cart) */}
              {!cartItem && (
                <div>
                  <span className="label">Quantity</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-md)', width: 'fit-content', overflow: 'hidden' }}>
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      style={{ width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg-secondary)', border: 'none', cursor: 'pointer', color: 'var(--color-text-primary)', fontSize: '18px' }}
                    >
                      <Minus size={15} />
                    </button>
                    <span style={{ padding: '0 16px', fontSize: '15px', fontWeight: '700', minWidth: '46px', textAlign: 'center', color: 'var(--color-text-primary)' }}>
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                      style={{ width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg-secondary)', border: 'none', cursor: 'pointer', color: 'var(--color-text-primary)', fontSize: '18px' }}
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>
              )}

              {/* CTA Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {cartItem ? (
                    <div
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: 'var(--color-primary)',
                        borderRadius: 'var(--radius-md)',
                        height: '46px',
                        overflow: 'hidden',
                        border: '1.5px solid var(--color-primary)',
                      }}
                    >
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={handleDecrement}
                        style={{
                          width: '46px',
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'var(--color-primary)',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#ffffff',
                          transition: 'background var(--transition-fast)',
                          flexShrink: 0,
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-primary-dark)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-primary)'; }}
                      >
                        <Minus size={16} strokeWidth={2.8} />
                      </button>

                      <div
                        style={{
                          flex: 1,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'var(--color-surface)',
                          color: 'var(--color-text-primary)',
                          fontSize: '15px',
                          fontWeight: '800',
                          height: '100%',
                          userSelect: 'none',
                        }}
                      >
                        {cartItem.quantity}
                      </div>

                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={handleIncrement}
                        disabled={Boolean(product.stockCount && cartItem.quantity >= product.stockCount)}
                        style={{
                          width: '46px',
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'var(--color-primary)',
                          border: 'none',
                          cursor: product.stockCount && cartItem.quantity >= product.stockCount ? 'not-allowed' : 'pointer',
                          color: '#ffffff',
                          transition: 'background var(--transition-fast)',
                          opacity: product.stockCount && cartItem.quantity >= product.stockCount ? 0.5 : 1,
                          flexShrink: 0,
                        }}
                        onMouseEnter={(e) => {
                          if (!product.stockCount || cartItem.quantity < product.stockCount) {
                            e.currentTarget.style.background = 'var(--color-primary-dark)';
                          }
                        }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-primary)'; }}
                      >
                        <Plus size={16} strokeWidth={2.8} />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={handleAddToCart}
                      disabled={!product.inStock}
                      className="btn btn-lg"
                      style={{
                        flex: 1,
                        background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
                        color: 'white',
                        border: 'none',
                        boxShadow: 'none',
                        fontSize: '15px',
                        height: '46px',
                      }}
                    >
                      <ShoppingCart size={18} /> Add to Cart
                    </button>
                  )}
                </div>

                <button
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="btn btn-secondary btn-lg btn-full"
                  style={{ fontSize: '15px', height: '46px' }}
                >
                  <Zap size={17} />
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Product Details Section ── */}
        <section className="product-details-section" style={{ marginBottom: '36px' }}>
          <div className="product-details-card">
            <h2 style={{
              fontSize: '17px',
              fontWeight: '800',
              fontFamily: 'var(--font-display)',
              color: 'var(--color-text-primary)',
              marginBottom: '14px',
              borderBottom: '2px solid var(--color-primary)',
              paddingBottom: '6px',
              display: 'inline-block',
            }}>
              Product Details
            </h2>

            <div style={{ fontSize: '14.5px', color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
              <p style={{ whiteSpace: 'pre-line' }}>
                {product.description || product.shortDescription}
              </p>
            </div>

            {product.tags && product.tags.length > 0 && (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '18px', paddingTop: '14px', borderTop: '1px solid var(--color-border-subtle)' }}>
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-full)',
                      background: 'var(--color-bg-secondary)',
                      border: '1px solid var(--color-border)',
                      fontSize: '11.5px',
                      color: 'var(--color-text-secondary)',
                      fontWeight: '600',
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── Related Products ── */}
        {relatedProducts.length > 0 && (
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '16px', color: 'var(--color-text-primary)' }}>
              Related Products
            </h2>
            <div className="product-grid">
              {relatedProducts.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>

      <style>{`
        /* Main product unified card */
        .product-main-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          padding: 24px;
          box-shadow: var(--shadow-sm);
          margin-bottom: 20px;
        }

        .product-detail-grid {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: 36px;
          align-items: start;
          width: 100%;
        }

        .product-gallery-container {
          min-width: 0;
          width: 100%;
          position: relative;
        }

        /* Swiper Box */
        .product-swiper-box {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          border-radius: var(--radius-sm);
          overflow: hidden;
          border: 1px solid var(--color-border);
          background: var(--color-bg-secondary);
          min-width: 0;
        }

        .product-main-swiper {
          position: absolute !important;
          inset: 0 !important;
          width: 100% !important;
          height: 100% !important;
        }

        .product-slide-img-wrap {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 12px;
        }

        /* Gallery Nav Arrows */
        .product-gallery-prev, .product-gallery-next {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.95);
          color: var(--color-text-primary);
          border: 1px solid rgba(0, 0, 0, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          opacity: 0.85;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .product-swiper-box:hover .product-gallery-prev,
        .product-swiper-box:hover .product-gallery-next {
          opacity: 1;
        }

        .product-gallery-prev {
          left: 10px;
        }

        .product-gallery-next {
          right: 10px;
        }

        .product-gallery-prev:hover, .product-gallery-next:hover {
          background: var(--color-primary) !important;
          color: #ffffff !important;
        }

        /* Gallery Pagination Dots */
        .product-gallery-pagination {
          position: absolute !important;
          bottom: 10px !important;
          left: 0 !important;
          right: 0 !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          gap: 5px !important;
          z-index: 10 !important;
          width: 100% !important;
        }

        .product-gallery-pagination .swiper-pagination-bullet {
          width: 6.5px;
          height: 6.5px;
          background: #000000 !important;
          opacity: 0.25;
          border-radius: 50%;
          margin: 0 2px !important;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .product-gallery-pagination .swiper-pagination-bullet-active {
          background: var(--color-primary) !important;
          opacity: 1 !important;
          width: 16px !important;
          border-radius: 4px !important;
        }

        /* Thumbnail row */
        .product-thumbnails-list {
          display: flex;
          gap: 8px;
          margin-top: 10px;
          overflow-x: auto;
          padding-bottom: 2px;
        }

        .product-thumb-btn {
          width: 58px;
          height: 58px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          position: relative;
          flex-shrink: 0;
          border: 1.5px solid var(--color-border);
          background: var(--color-surface);
          cursor: pointer;
          padding: 3px;
          transition: all var(--transition-fast);
        }

        .product-thumb-btn.active, .product-thumb-btn:hover {
          border-color: var(--color-primary);
        }

        /* Details Card */
        .product-details-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          padding: 22px 24px;
          box-shadow: var(--shadow-sm);
        }

        @media (max-width: 768px) {
          .product-main-card {
            padding: 16px;
          }
          .product-detail-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
          .product-details-card {
            padding: 16px !important;
          }
        }
      `}</style>
    </div>
  );
}

