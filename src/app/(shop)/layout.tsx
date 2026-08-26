import { Suspense } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function ShopLayout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <Suspense fallback={null}>
        <Navbar />
      </Suspense>
      <main style={{ flex: 1, minHeight: '60vh' }}>
        {children}
      </main>
      <Footer />
    </>
  );
}
