import { formatPrice } from '@/lib/utils';

interface ProductPriceProps {
  price: number;
  discountPrice?: number;
  discountPercentage?: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const SIZE_MAP = {
  sm: { current: '15px', original: '12px', badge: '11px' },
  md: { current: '20px', original: '14px', badge: '12px' },
  lg: { current: '26px', original: '16px', badge: '13px' },
  xl: { current: '32px', original: '18px', badge: '14px' },
};

export default function ProductPrice({ price, discountPrice, discountPercentage, size = 'md' }: ProductPriceProps) {
  const sizes = SIZE_MAP[size];
  const savings = discountPrice ? price - discountPrice : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: sizes.current, fontWeight: '800', color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>
          {formatPrice(discountPrice ?? price)}
        </span>
        {discountPrice && (
          <>
            <span style={{ fontSize: sizes.original, color: 'var(--color-text-muted)', textDecoration: 'line-through' }}>
              {formatPrice(price)}
            </span>
            {discountPercentage && (
              <span style={{ fontSize: sizes.badge, fontWeight: '700', color: '#16a34a', background: 'rgba(22, 163, 74, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                Save {discountPercentage}%
              </span>
            )}
          </>
        )}
      </div>
      {savings > 0 && (
        <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
          You save <strong style={{ color: '#22c55e' }}>{formatPrice(savings)}</strong>
        </p>
      )}
    </div>
  );
}
