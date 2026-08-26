'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { X, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import CartItem from './CartItem';
import { formatPrice } from '@/lib/utils';
import { ROUTES } from '@/constants/routes';

export default function CartDrawer() {
  const { cart, isCartOpen, closeCart, clearCart } = useCart();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close on ESC key and prevent body scroll when open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) {
        closeCart();
      }
    };

    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        onClick={closeCart}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(9, 9, 11, 0.6)',
          backdropFilter: 'blur(4px)',
          zIndex: 1000,
          opacity: isCartOpen ? 1 : 0,
          pointerEvents: isCartOpen ? 'auto' : 'none',
          visibility: isCartOpen ? 'visible' : 'hidden',
          transition: 'opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      />

      {/* Side Panel Modal */}
      <aside
        ref={drawerRef}
        aria-label="Shopping Cart Drawer"
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: 'min(440px, 90vw)',
          height: '100dvh',
          background: 'var(--color-surface)',
          zIndex: 1001,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'none',
          borderLeft: '1px solid var(--color-border)',
          transform: isCartOpen ? 'translateX(0)' : 'translateX(100%)',
          visibility: isCartOpen ? 'visible' : 'hidden',
          transition: 'transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
          overflow: 'hidden',
        }}
      >
        {/* ── Drawer Header ── */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--color-surface)',
            flexShrink: 0,
          }}
        >
          <h2
            style={{
              fontSize: '18px',
              fontWeight: '800',
              color: 'var(--color-text-primary)',
              fontFamily: 'var(--font-display)',
              margin: 0,
            }}
          >
            Shopping Cart
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {cart.items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                aria-label="Clear Cart"
                title="Clear Cart"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '6px 10px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#ef4444',
                  background: 'rgba(239, 68, 68, 0.08)',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  transition: 'background var(--transition-fast)',
                }}
              >
                <Trash2 size={13} />
                <span>Clear</span>
              </button>
            )}

            <button
              type="button"
              onClick={closeCart}
              aria-label="Close Cart"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                background: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--color-text-primary)',
                transition: 'all var(--transition-fast)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-primary)';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.borderColor = 'var(--color-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--color-bg-secondary)';
                e.currentTarget.style.color = 'var(--color-text-primary)';
                e.currentTarget.style.borderColor = 'var(--color-border)';
              }}
            >
              <X size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* ── Drawer Body: Cart Items or Empty State ── */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '12px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          {cart.items.length === 0 ? (
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '40px 20px',
                gap: '14px',
              }}
            >
              <div
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  background: 'var(--color-bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-muted)',
                }}
              >
                <ShoppingBag size={32} strokeWidth={1.5} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--color-text-primary)', margin: 0 }}>
                Your cart is empty
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', maxWidth: '260px', margin: 0 }}>
                Looks like you haven&apos;t added anything to your cart yet.
              </p>
              <Link
                href={ROUTES.PRODUCTS}
                onClick={closeCart}
                className="btn btn-primary"
                style={{
                  marginTop: '8px',
                  padding: '10px 24px',
                  fontSize: '13px',
                  fontWeight: '700',
                }}
              >
                Start Shopping <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            cart.items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))
          )}
        </div>

        {/* ── Drawer Footer ── */}
        {cart.items.length > 0 && (
          <div
            style={{
              padding: '16px 20px 20px',
              borderTop: '1px solid var(--color-border)',
              background: 'var(--color-surface)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              flexShrink: 0,
              boxShadow: '0 -4px 16px rgba(0, 0, 0, 0.05)',
            }}
          >
            {/* Subtotal breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--color-text-secondary)' }}>
                <span>Subtotal</span>
                <span style={{ fontWeight: '600', color: 'var(--color-text-primary)' }}>{formatPrice(cart.subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--color-text-secondary)' }}>
                <span>Estimated Shipping</span>
                <span style={{ fontWeight: '600', color: cart.shippingFee === 0 ? '#16a34a' : 'var(--color-text-primary)' }}>
                  {cart.shippingFee === 0 ? 'FREE' : formatPrice(cart.shippingFee)}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '16px',
                  fontWeight: '800',
                  color: 'var(--color-text-primary)',
                  paddingTop: '6px',
                  borderTop: '1px dashed var(--color-border)',
                  marginTop: '2px',
                }}
              >
                <span>Total</span>
                <span style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '18px' }}>
                  {formatPrice(cart.total)}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <Link
              href={ROUTES.CHECKOUT}
              onClick={closeCart}
              className="btn btn-primary btn-full"
              style={{
                padding: '13px 20px',
                fontSize: '15px',
                fontWeight: '700',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                textDecoration: 'none',
              }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
