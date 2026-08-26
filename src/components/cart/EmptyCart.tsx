import Link from 'next/link';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export default function EmptyCart() {
  return (
    <div style={{ textAlign: 'center', padding: '80px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
      <div style={{
        width: '100px', height: '100px', borderRadius: '50%',
        background: 'rgba(249,115,22,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '8px',
      }}>
        <ShoppingCart size={44} style={{ color: 'var(--color-primary)', opacity: 0.7 }} />
      </div>
      <h2 style={{ fontSize: '24px', fontWeight: '800', fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)' }}>
        Your Cart is Empty
      </h2>
      <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', maxWidth: '360px', lineHeight: 1.6 }}>
        Looks like you haven't added anything yet. Browse our collection and find something you love!
      </p>
      <Link href={ROUTES.PRODUCTS} className="btn btn-primary btn-lg" style={{ marginTop: '8px' }}>
        Start Shopping <ArrowRight size={18} />
      </Link>
    </div>
  );
}
