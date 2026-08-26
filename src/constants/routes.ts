export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (slug: string) => `/products/${slug}`,
  CATEGORY: (slug: string) => `/products?category=${slug}`,
  SALE: '/products?sale=true',
  CART: '/cart',
  CHECKOUT: '/checkout',
  CONTACT: '/contact',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: ROUTES.HOME },
  { label: 'Products', href: ROUTES.PRODUCTS },
  { label: 'Sale', href: '/products?sale=true' },
  { label: 'Contact', href: ROUTES.CONTACT },
] as const;
