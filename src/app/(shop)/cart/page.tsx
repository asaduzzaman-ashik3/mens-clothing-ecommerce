'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { ROUTES } from '@/constants/routes';

export default function CartPage() {
  const { openCart } = useCart();
  const router = useRouter();

  useEffect(() => {
    openCart();
    router.replace(ROUTES.PRODUCTS);
  }, [openCart, router]);

  return null;
}
