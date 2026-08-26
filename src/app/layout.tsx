import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import Providers from '@/providers/Providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'HYPER TOUCH — Elevated Essentials & Premium Apparel',
    template: '%s | HYPER TOUCH',
  },
  description:
    'Shop premium men’s clothing — T-Shirts, Shirts, Jeans, Pants, Blazers, Jackets, and Trousers at HYPER TOUCH.',
  keywords: [
    'mens clothing',
    'mens fashion',
    'hyper touch',
    'hyper touch fashion',
    't-shirts',
    'shirts',
    'jeans',
    'pants',
    'blazers',
    'jackets',
    'trousers',
    'hypertouch bangladesh',
  ],
  authors: [{ name: 'HYPER TOUCH' }],
  openGraph: {
    title: 'HYPER TOUCH — Elevated Essentials & Premium Apparel',
    description: 'Shop premium men’s clothing — T-Shirts, Shirts, Jeans, Pants, Blazers, Jackets, and Trousers at HYPER TOUCH.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HYPER TOUCH — Elevated Essentials & Premium Apparel',
    description: 'Shop premium men’s clothing — T-Shirts, Shirts, Jeans, Pants, Blazers, Jackets, and Trousers at HYPER TOUCH.',
  },
  icons: {
    icon: [
      { url: '/images/banners/fav-icon.png?v=9', type: 'image/png' },
    ],
    shortcut: '/images/banners/fav-icon.png?v=9',
    apple: '/images/banners/fav-icon.png?v=9',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${outfit.variable}`}
    >
      <head>
        <link rel="icon" href="/images/banners/fav-icon.png?v=9" type="image/png" />
        <link rel="shortcut icon" href="/images/banners/fav-icon.png?v=9" type="image/png" />
        <link rel="apple-touch-icon" href="/images/banners/fav-icon.png?v=9" />
      </head>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
