'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import type { Product } from '@/types/product';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import { ROUTES } from '@/constants/routes';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { cart, addToCart, removeFromCart, updateQuantity } = useCart();
  const cartItem = cart.items.find((item) => item.product.id === product.id);
  const primaryImage = product.images.find((img) => img.isPrimary) ?? product.images[0];

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!cartItem) {
      addToCart(product);
      return;
    }
    if (product.stockCount && cartItem.quantity >= product.stockCount) return;
    updateQuantity(cartItem.id, cartItem.quantity + 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!cartItem) return;
    if (cartItem.quantity <= 1) {
      removeFromCart(cartItem.id);
    } else {
      updateQuantity(cartItem.id, cartItem.quantity - 1);
    }
  };

  return (
    <article className="card" style={{ display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden', height: '100%' }}>
      {/* Top Left Chip (Discount / Out of Stock) */}
      {product.isOnSale && product.discountPercentage ? (
        <span
          className="card-chip card-chip-left"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 2,
            background: 'var(--color-olive)',
            color: '#ffffff',
            padding: '4px 10px',
            fontSize: '11px',
            fontWeight: '600',
            borderBottomRightRadius: '12px',
            pointerEvents: 'none',
            lineHeight: 1.2,
          }}
        >
          Save {product.discountPercentage}%
        </span>
      ) : !product.inStock ? (
        <span
          className="card-chip card-chip-left"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 2,
            background: 'rgba(0,0,0,0.65)',
            color: '#ffffff',
            padding: '4px 10px',
            fontSize: '11px',
            fontWeight: '600',
            borderBottomRightRadius: '12px',
            pointerEvents: 'none',
            lineHeight: 1.2,
          }}
        >
          Out of Stock
        </span>
      ) : null}

      {/* Top Right Chip (New / Best Seller) */}
      {product.isNewArrival ? (
        <span
          className="card-chip card-chip-right"
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            zIndex: 2,
            background: '#C88A2E',
            color: '#ffffff',
            padding: '4px 10px',
            fontSize: '11px',
            fontWeight: '600',
            borderBottomLeftRadius: '12px',
            pointerEvents: 'none',
            lineHeight: 1.2,
          }}
        >
          New
        </span>
      ) : product.isBestSeller ? (
        <span
          className="card-chip card-chip-right"
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            zIndex: 2,
            background: '#25261F',
            color: '#ffffff',
            padding: '4px 10px',
            fontSize: '11px',
            fontWeight: '600',
            borderBottomLeftRadius: '12px',
            pointerEvents: 'none',
            lineHeight: 1.2,
          }}
        >
          Best Seller
        </span>
      ) : null}

      {/* Image */}
      <Link href={ROUTES.PRODUCT_DETAIL(product.slug)} style={{ textDecoration: 'none', display: 'block' }}>
        <div className="img-zoom aspect-product" style={{ background: 'var(--color-bg-secondary)', position: 'relative' }}>
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt}
              fill
              quality={95}
              loading="lazy"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px"
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
              No Image
            </div>
          )}
        </div>
      </Link>

      {/* Content — ONLY Title, Price, and Add to Cart / Quantity Selector */}
      <div style={{ padding: '10px 10px 12px', display: 'flex', flexDirection: 'column', flex: 1, gap: '8px', justifyContent: 'space-between' }}>
        <div>
          {/* Name / Title */}
          <Link href={ROUTES.PRODUCT_DETAIL(product.slug)} style={{ textDecoration: 'none' }}>
            <h3 className="line-clamp-2" style={{ fontSize: '13.5px', fontWeight: '500', color: 'var(--color-text-primary)', fontFamily: 'var(--font-display)', lineHeight: 1.3, minHeight: '34px' }}>
              {product.name}
            </h3>
          </Link>

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginTop: '4px' }}>
            <span className="price-current" style={{ fontSize: '15.5px' }}>{formatPrice(product.discountPrice ?? product.price)}</span>
            {product.discountPrice && (
              <span className="price-original" style={{ fontSize: '11.5px' }}>{formatPrice(product.price)}</span>
            )}
          </div>
        </div>

        {/* Action Area: Add to Cart Button or Quantity Controls */}
        {cartItem ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'stretch',
              justifyContent: 'space-between',
              background: 'var(--color-surface)',
              border: '1.5px solid var(--color-primary)',
              borderRadius: 'var(--radius-sm)',
              overflow: 'hidden',
              height: '34px',
            }}
          >
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={handleDecrement}
              style={{
                width: '36px',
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
              <Minus size={14} strokeWidth={2.8} />
            </button>

            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--color-surface)',
                color: 'var(--color-text-primary)',
                fontSize: '14px',
                fontWeight: '800',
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
                width: '36px',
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
              <Plus size={14} strokeWidth={2.8} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => product.inStock && addToCart(product)}
            disabled={!product.inStock}
            className="btn btn-full"
            style={{
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
              color: 'white',
              border: 'none',
              fontSize: '12.5px',
              fontWeight: '700',
              padding: '6px 10px',
              borderRadius: 'var(--radius-sm)',
              boxShadow: 'none',
              height: '34px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              cursor: product.inStock ? 'pointer' : 'not-allowed',
            }}
          >
            <ShoppingCart size={14} />
            {!product.inStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
        )}
      </div>
    </article>
  );
}
