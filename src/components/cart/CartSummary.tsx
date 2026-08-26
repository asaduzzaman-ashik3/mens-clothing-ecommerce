import Link from 'next/link';
import { formatPrice } from '@/lib/utils';
import type { Cart } from '@/types/cart';
import { SITE_CONFIG } from '@/constants/config';
import { ROUTES } from '@/constants/routes';
import { Truck, Tag, ShieldCheck } from 'lucide-react';

interface CartSummaryProps {
  cart: Cart;
  showCheckoutButton?: boolean;
}

export default function CartSummary({ cart, showCheckoutButton = true }: CartSummaryProps) {
  const freeShippingRemaining = SITE_CONFIG.freeShippingThreshold - cart.subtotal;

  return (
    <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px', position: 'sticky', top: '100px' }}>
      <h3 style={{ fontSize: '18px', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '20px', color: 'var(--color-text-primary)' }}>
        Order Summary
      </h3>

      {/* Free shipping progress */}
      {freeShippingRemaining > 0 && (
        <div style={{ background: 'rgba(249,115,22,0.06)', border: '1px solid rgba(249,115,22,0.15)', borderRadius: 'var(--radius-md)', padding: '12px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Truck size={14} style={{ color: 'var(--color-primary)' }} />
            <p style={{ fontSize: '12px', fontWeight: '600', color: 'var(--color-text-primary)' }}>
              Add <strong style={{ color: 'var(--color-primary)' }}>{formatPrice(freeShippingRemaining)}</strong> more for free shipping!
            </p>
          </div>
          <div style={{ height: '4px', background: 'var(--color-border)', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: '2px',
              background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))',
              width: `${Math.min(100, (cart.subtotal / SITE_CONFIG.freeShippingThreshold) * 100)}%`,
              transition: 'width var(--transition-base)',
            }} />
          </div>
        </div>
      )}

      {freeShippingRemaining <= 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 'var(--radius-md)', padding: '10px 12px', marginBottom: '20px' }}>
          <Truck size={14} style={{ color: '#22c55e' }} />
          <p style={{ fontSize: '12px', fontWeight: '700', color: '#22c55e' }}>🎉 You qualify for free shipping!</p>
        </div>
      )}

      {/* Summary Lines */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>Subtotal ({cart.itemCount} items)</span>
          <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--color-text-primary)' }}>{formatPrice(cart.subtotal)}</span>
        </div>
        {cart.discount > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '14px', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Tag size={12} /> Discount
            </span>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#22c55e' }}>-{formatPrice(cart.discount)}</span>
          </div>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '14px', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Truck size={12} /> Shipping
          </span>
          <span style={{ fontSize: '14px', fontWeight: '600', color: cart.shippingFee === 0 ? '#22c55e' : 'var(--color-text-primary)' }}>
            {cart.shippingFee === 0 ? 'FREE' : formatPrice(cart.shippingFee)}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="divider" style={{ marginBottom: '16px' }} />

      {/* Total */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <span style={{ fontSize: '16px', fontWeight: '700', color: 'var(--color-text-primary)' }}>Total</span>
        <span style={{ fontSize: '24px', fontWeight: '900', color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>
          {formatPrice(cart.total)}
        </span>
      </div>

      {showCheckoutButton && (
        <>
          <Link href={ROUTES.CHECKOUT} className="btn btn-primary btn-full btn-lg" style={{ marginBottom: '12px', justifyContent: 'center' }}>
            Proceed to Checkout
          </Link>
          <Link href={ROUTES.PRODUCTS} className="btn btn-secondary btn-full" style={{ justifyContent: 'center', fontSize: '13px' }}>
            Continue Shopping
          </Link>
        </>
      )}

      {/* Trust Badges */}
      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ShieldCheck size={14} style={{ color: 'var(--color-text-muted)' }} />
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Secure Payment</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Truck size={14} style={{ color: 'var(--color-text-muted)' }} />
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Fast Delivery</span>
        </div>
      </div>
    </div>
  );
}
