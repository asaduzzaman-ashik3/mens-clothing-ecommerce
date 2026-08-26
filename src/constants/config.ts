export const SITE_CONFIG = {
  name: 'HYPER TOUCH',
  tagline: 'Elevated Essentials & Premium Apparel',
  description: 'HYPER TOUCH — Premium men’s clothing engineered for style, performance, and comfort.',
  logo: '/images/logo/company-logo.png',
  email: 'support@hypertouch.com',
  phone: '+880 1700-888999',
  address: 'Level 5, Gulshan Avenue, Dhaka 1212, Bangladesh',
  currency: 'BDT',
  currencySymbol: '৳',
  shippingFee: 100,
  freeShippingThreshold: 3000,
  socialLinks: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    twitter: 'https://twitter.com',
    youtube: 'https://youtube.com',
  },
} as const;

export const PRODUCTS_PER_PAGE = 12;
export const FLASH_SALE_END_TIME = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
