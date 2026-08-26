'use client';

import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from '@/context/CartContext';
import { ThemeProvider } from '@/context/ThemeContext';
import CartDrawer from '@/components/cart/CartDrawer';

export default function Providers({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <ThemeProvider>
      <CartProvider>
        {children}
        <CartDrawer />
        <Toaster
            position={isMobile ? 'top-center' : 'top-right'}
            containerStyle={isMobile ? { top: 16, left: 0, right: 0, margin: '0 auto' } : undefined}
            toastOptions={{
              duration: 2500,
              style: {
                borderRadius: '8px',
                padding: '11px 18px',
                fontSize: '14px',
                fontWeight: '600',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                width: 'max-content',
                maxWidth: '92vw',
                whiteSpace: 'nowrap',
              },
              success: {
                style: {
                  background: '#16a34a',
                  color: '#ffffff',
                  boxShadow: '0 8px 24px rgba(22, 163, 74, 0.35)',
                  width: 'max-content',
                  maxWidth: '92vw',
                  whiteSpace: 'nowrap',
                },
                iconTheme: {
                  primary: '#ffffff',
                  secondary: '#16a34a',
                },
              },
              error: {
                style: {
                  background: 'var(--color-surface)',
                  color: 'var(--color-text-primary)',
                  border: '1px solid var(--color-border)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
                  width: 'max-content',
                  maxWidth: '92vw',
                  whiteSpace: 'nowrap',
                },
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#ffffff',
                },
              },
            }}
          />
      </CartProvider>
    </ThemeProvider>
  );
}
