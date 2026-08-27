'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus } from 'lucide-react';
import type { CartItem as CartItemType } from '@/types/cart';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { ROUTES } from '@/constants/routes';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { removeFromCart, updateQuantity } = useCart();
  const primaryImage = item.product.images.find((img) => img.isPrimary) ?? item.product.images[0];
  const unitPrice = item.product.discountPrice ?? item.product.price;

  return (
    <div style={{
      display: 'flex', gap: '10px', padding: '10px 12px',
      background: 'var(--color-surface)', border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-sm, 6px)', transition: 'all var(--transition-fast)',
      alignItems: 'center',
    }}>
      {/* Image */}
      <Link href={ROUTES.PRODUCT_DETAIL(item.product.slug)} style={{ flexShrink: 0 }}>
        <div style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', background: 'var(--color-bg-secondary)', position: 'relative' }}>
          {primaryImage && (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt}
              fill
              quality={90}
              loading="lazy"
              sizes="96px"
              style={{ objectFit: 'cover' }}
            />
          )}
        </div>
      </Link>

      {/* Details */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0, justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '6px' }}>
          <div style={{ minWidth: 0 }}>
            <Link href={ROUTES.PRODUCT_DETAIL(item.product.slug)} style={{ textDecoration: 'none' }}>
              <h4 className="line-clamp-1" style={{ fontSize: '13px', fontWeight: '700', color: 'var(--color-text-primary)', fontFamily: 'var(--font-display)', lineHeight: 1.25 }}>
                {item.product.name}
              </h4>
            </Link>
            <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '2px', lineHeight: 1 }}>{item.product.category}</p>
          </div>

          {/* Remove */}
          <button
            onClick={() => removeFromCart(item.id)}
            aria-label="Remove item"
            title="Remove item"
            style={{
              width: '28px',
              height: '28px',
              borderRadius: 'var(--radius-sm, 6px)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all var(--transition-fast)',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#ef4444';
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--color-text-muted)';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <Trash2 size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Variants */}
        {item.selectedVariants && Object.entries(item.selectedVariants).length > 0 && (
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {Object.entries(item.selectedVariants).map(([type, variant]) => (
              <span key={type} style={{
                fontSize: '10px', fontWeight: '600', color: 'var(--color-text-secondary)',
                background: 'var(--color-bg-secondary)', padding: '1px 5px', borderRadius: 'var(--radius-sm)',
              }}>
                {variant.value}
              </span>
            ))}
          </div>
        )}

        {/* Price & Quantity Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px', marginTop: '2px' }}>
          {/* Quantity Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              style={{
                width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--color-bg-secondary)', border: 'none', cursor: item.quantity <= 1 ? 'not-allowed' : 'pointer',
                color: 'var(--color-text-secondary)', transition: 'all var(--transition-fast)',
              }}
            >
              <Minus size={10} />
            </button>
            <span style={{ padding: '0 5px', fontSize: '11px', fontWeight: '700', color: 'var(--color-text-primary)', minWidth: '20px', textAlign: 'center' }}>
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              disabled={Boolean(item.product.stockCount && item.quantity >= item.product.stockCount)}
              style={{
                width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--color-bg-secondary)', border: 'none', cursor: (item.product.stockCount && item.quantity >= item.product.stockCount) ? 'not-allowed' : 'pointer',
                color: 'var(--color-text-secondary)', transition: 'all var(--transition-fast)',
              }}
            >
              <Plus size={10} />
            </button>
          </div>

          {/* Price Calculation: Actual Price x Quantity = Final Amount */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '3px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--color-text-secondary)' }}>
              {formatPrice(unitPrice)} × {item.quantity} =
            </span>
            <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>
              {formatPrice(item.totalPrice)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
