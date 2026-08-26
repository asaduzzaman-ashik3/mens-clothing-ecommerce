'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  ShoppingCart, ShoppingBag, Search,
  Home, LayoutGrid,
  Menu, X, ArrowRight, Sparkles, ChevronRight, Tag, Layers,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { cn, formatPrice } from '@/lib/utils';
import productsData from '@/data/products.json';
import categoriesData from '@/data/categories.json';
import type { Product } from '@/types/product';
import type { Category } from '@/types/category';

function NavbarContent() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { cart, openCart, isCartOpen } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setSearchFocused(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      router.push(`/products?search=${encodeURIComponent(q)}`);
    } else {
      router.push('/products');
    }
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setSearchFocused(false);
  };

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchResults: Product[] = trimmedQuery
    ? (productsData as Product[]).filter((p) => {
        return (
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.category.toLowerCase().includes(trimmedQuery) ||
          p.shortDescription.toLowerCase().includes(trimmedQuery) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(trimmedQuery)))
        );
      }).slice(0, 6)
    : [];

  const cartCount = cart.items.length;

  /* ── Shared icon-action button style ── */
  const actionBtn = (active = false): React.CSSProperties => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '3px',
    padding: '6px 10px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    borderRadius: 'var(--radius-md)',
    color: active ? 'var(--color-primary)' : 'var(--color-text-secondary)',
    textDecoration: 'none',
    transition: 'color var(--transition-fast)',
    position: 'relative',
    flexShrink: 0,
  });

  const actionLabel: React.CSSProperties = {
    fontSize: '10px',
    fontWeight: '600',
    whiteSpace: 'nowrap',
    letterSpacing: '0.01em',
  };

  const Badge = ({ count }: { count: number }) =>
    count > 0 ? (
      <span style={{
        position: 'absolute', top: '2px', right: '4px',
        background: 'var(--color-primary)', color: 'white',
        fontSize: '9px', fontWeight: '800',
        minWidth: '16px', height: '16px', borderRadius: '8px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: '2px solid var(--color-surface)',
        padding: '0 2px',
      }}>
        {count > 99 ? '99+' : count}
      </span>
    ) : null;

  /* ── Live Search Dropdown Component ── */
  const SearchResultsDropdown = ({ isMobile = false }: { isMobile?: boolean }) => {
    if (!trimmedQuery) return null;

    return (
      <div
        style={{
          position: 'absolute',
          top: 'calc(100% + 8px)',
          left: 0,
          right: 0,
          background: 'var(--color-surface)',
          border: '1.5px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.22)',
          zIndex: 100,
          overflow: 'hidden',
          animation: 'fadeIn 0.15s ease',
          maxHeight: isMobile ? '60vh' : '440px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '9px 14px',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--color-bg-secondary)',
        }}>
          <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {searchResults.length > 0 ? `Products (${searchResults.length})` : 'Search Results'}
          </span>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
            Press Enter for all
          </span>
        </div>

        {/* Results List */}
        <div className="no-scrollbar" style={{ overflowY: 'auto', padding: '6px' }}>
          {searchResults.length > 0 ? (
            searchResults.map((product) => {
              const primaryImg = product.images.find((img) => img.isPrimary) ?? product.images[0];
              const price = product.discountPrice ?? product.price;

              return (
                <div
                  key={product.id}
                  onClick={() => {
                    router.push(`/products/${product.slug}`);
                    setSearchFocused(false);
                    setSearchOpen(false);
                    setMobileMenuOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    transition: 'background 0.15s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-bg-secondary)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                >
                  {/* Thumbnail */}
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    position: 'relative',
                    flexShrink: 0,
                    background: 'var(--color-bg-secondary)',
                  }}>
                    {primaryImg ? (
                      <Image
                        src={primaryImg.url}
                        alt={primaryImg.alt || product.name}
                        fill
                        quality={90}
                        sizes="88px"
                        style={{ objectFit: 'cover' }}
                      />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: 'var(--color-text-muted)' }}>
                        No Img
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4
                      style={{
                        fontSize: '13px',
                        fontWeight: '600',
                        color: 'var(--color-text-primary)',
                        margin: 0,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {product.name}
                    </h4>
                    <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', margin: '2px 0 0' }}>
                      {product.category}
                    </p>
                  </div>

                  {/* Price */}
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--color-primary)' }}>
                      {formatPrice(price)}
                    </div>
                    {product.discountPrice && (
                      <div style={{ fontSize: '10.5px', color: 'var(--color-text-muted)', textDecoration: 'line-through' }}>
                        {formatPrice(product.price)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div style={{ padding: '20px 14px', textAlign: 'center' }}>
              <p style={{ fontSize: '12.5px', color: 'var(--color-text-secondary)', margin: '0 0 8px' }}>
                No products found matching &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  router.push('/products');
                  setSearchFocused(false);
                  setSearchOpen(false);
                  setMobileMenuOpen(false);
                }}
                style={{
                  fontSize: '12px',
                  color: 'var(--color-primary)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: '600',
                }}
              >
                Browse all products &rarr;
              </button>
            </div>
          )}
        </div>

        {/* Footer: View All Results */}
        {searchResults.length > 0 && (
          <button
            type="button"
            onClick={() => handleSearch()}
            style={{
              padding: '9px 14px',
              borderTop: '1px solid var(--color-border)',
              background: 'var(--color-bg-secondary)',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              fontSize: '12px',
              fontWeight: '700',
              color: 'var(--color-primary)',
              transition: 'background 0.15s ease',
              width: '100%',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(38, 54, 74, 0.08)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-bg-secondary)'; }}
          >
            <span>View all products for &ldquo;{searchQuery}&rdquo;</span>
            <ArrowRight size={13} />
          </button>
        )}
      </div>
    );
  };

  return (
    <>
      {/* ══════════════════════════════════════════
          DESKTOP NAVBAR
      ══════════════════════════════════════════ */}
      <nav className={cn('navbar', scrolled && 'navbar-scrolled')} style={{ display: 'none' }} id="desktop-navbar">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', height: '72px', gap: '20px' }}>

            {/* Logo */}
            <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
              <Image
                src="/images/logo/company-logo.png"
                alt="HYPER TOUCH"
                width={180}
                height={52}
                priority
                unoptimized
                style={{ objectFit: 'contain', height: '48px', width: 'auto' }}
              />
            </Link>

            {/* Search Bar — Center with Live Preview Dropdown */}
            <div ref={searchContainerRef} style={{ flex: 1, maxWidth: '520px', margin: '0 auto', position: 'relative' }}>
              <form onSubmit={handleSearch} style={{ position: 'relative', width: '100%' }}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  onFocus={() => setSearchFocused(true)}
                  placeholder="Search T-Shirts, Shirts, Blazers, Jackets..."
                  style={{
                    width: '100%', height: '42px',
                    padding: '0 44px 0 16px',
                    borderRadius: 'var(--radius-full)',
                    border: searchFocused && trimmedQuery ? '1.5px solid var(--color-primary)' : '1.5px solid var(--color-border)',
                    background: 'var(--color-bg-secondary)',
                    color: 'var(--color-text-primary)',
                    fontSize: '14px',
                    outline: 'none',
                    fontFamily: 'var(--font-body)',
                    transition: 'border-color var(--transition-fast)',
                  }}
                />
                <button
                  type="submit"
                  aria-label="Search"
                  style={{
                    position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'var(--color-primary)', display: 'flex', alignItems: 'center',
                  }}
                >
                  <Search size={18} />
                </button>
              </form>

              {/* Desktop Live Results Popover */}
              {searchFocused && trimmedQuery && <SearchResultsDropdown />}
            </div>

            {/* Right Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px', marginLeft: 'auto' }}>

              {/* Products */}
              <Link href="/products" style={actionBtn()}>
                <LayoutGrid size={22} />
                <span style={actionLabel}>Products</span>
              </Link>

              {/* Cart */}
              <button
                type="button"
                onClick={openCart}
                style={{ ...actionBtn(isCartOpen), position: 'relative' }}
                aria-label="Open Cart"
              >
                <ShoppingCart size={22} />
                <span style={actionLabel}>Cart</span>
                <Badge count={cartCount} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ══════════════════════════════════════════
          MOBILE TOP BAR
      ══════════════════════════════════════════ */}
      <header id="mobile-topbar" style={{
        display: 'none',
        position: 'relative', zIndex: 50,
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
        boxShadow: scrolled ? 'var(--shadow-md)' : 'none',
        transition: 'box-shadow var(--transition-base)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: '56px', padding: '0 16px',
        }}>
          {/* Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--color-text-primary)', borderRadius: 'var(--radius-md)',
            }}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo center */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
            <Image
              src="/images/logo/company-logo.png"
              alt="HYPER TOUCH"
              width={140}
              height={42}
              priority
              unoptimized
              style={{ objectFit: 'contain', height: '38px', width: 'auto' }}
            />
          </Link>

          {/* Cart */}
          <button
            type="button"
            onClick={openCart}
            aria-label="Open Cart"
            style={{
              position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: '40px', height: '40px', background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--color-text-primary)',
            }}
          >
            <ShoppingCart size={22} />
            <Badge count={cartCount} />
          </button>
        </div>
      </header>

      {/* ══════════════════════════════════════════
          MOBILE LEFT PANEL MODAL (CATEGORIES & MENU)
      ══════════════════════════════════════════ */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 150,
          background: 'rgba(0, 0, 0, 0.55)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          opacity: mobileMenuOpen ? 1 : 0,
          visibility: mobileMenuOpen ? 'visible' : 'hidden',
          pointerEvents: mobileMenuOpen ? 'auto' : 'none',
          transition: 'opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        onClick={() => setMobileMenuOpen(false)}
      >
        {/* Left Panel Drawer */}
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            width: '320px',
            maxWidth: '85vw',
            height: '100%',
            background: 'var(--color-surface)',
            borderRight: '1px solid var(--color-border)',
            boxShadow: '8px 0 32px rgba(38, 54, 74, 0.15)',
            display: 'flex',
            flexDirection: 'column',
            transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(-100%)',
            transition: 'transform 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
            overflow: 'hidden',
          }}
        >
            {/* Header */}
            <div
              style={{
                padding: '14px 18px',
                borderBottom: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'var(--color-bg-secondary)',
              }}
            >
              <Link href="/" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center' }}>
                <Image
                  src="/images/logo/company-logo.png"
                  alt="HYPER TOUCH"
                  width={130}
                  height={38}
                  unoptimized
                  style={{ objectFit: 'contain', height: '34px', width: 'auto' }}
                />
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-surface)',
                  color: 'var(--color-text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="no-scrollbar" style={{ flex: 1, overflowY: 'auto', padding: '16px 14px 24px' }}>
              {/* Search Bar */}
              <form onSubmit={handleSearch} style={{ position: 'relative', marginBottom: '20px' }}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  style={{
                    width: '100%',
                    height: '40px',
                    padding: '0 38px 0 14px',
                    borderRadius: 'var(--radius-full)',
                    border: '1.5px solid var(--color-border)',
                    background: 'var(--color-bg-secondary)',
                    fontSize: '13px',
                    outline: 'none',
                    color: 'var(--color-text-primary)',
                    fontFamily: 'var(--font-body)',
                  }}
                />
                <button
                  type="submit"
                  aria-label="Search"
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--color-primary)',
                  }}
                >
                  <Search size={16} />
                </button>
              </form>

              {/* Categories Section Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', padding: '0 4px' }}>
                <Layers size={15} color="var(--color-primary)" />
                <span style={{ fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-primary)' }}>
                  All Categories
                </span>
              </div>

              {/* Categories List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '24px' }}>
                {/* All Products Option */}
                <button
                  onClick={() => {
                    router.push('/products');
                    setMobileMenuOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-md)',
                    border: 'none',
                    background: pathname === '/products' && !searchParams.get('category') ? 'var(--color-bg-secondary)' : 'transparent',
                    color: 'var(--color-text-primary)',
                    fontWeight: '600',
                    fontSize: '14px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Sparkles size={16} color="var(--color-primary)" />
                    All Products
                  </span>
                  <ChevronRight size={16} color="var(--color-text-muted)" />
                </button>

                {(categoriesData as Category[]).map((category) => {
                  const isActive = searchParams.get('category') === category.slug;
                  return (
                    <button
                      key={category.id}
                      onClick={() => {
                        router.push(`/products?category=${category.slug}`);
                        setMobileMenuOpen(false);
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-md)',
                        border: 'none',
                        background: isActive ? 'var(--color-bg-secondary)' : 'transparent',
                        color: isActive ? 'var(--color-primary)' : 'var(--color-text-primary)',
                        fontWeight: isActive ? '700' : '500',
                        fontSize: '14px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{
                          width: '28px', height: '28px', borderRadius: '6px',
                          background: 'var(--color-bg-secondary)', overflow: 'hidden',
                          position: 'relative', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                          {category.image ? (
                            <Image src={category.image} alt={category.name} fill sizes="28px" style={{ objectFit: 'cover' }} />
                          ) : (
                            <Tag size={14} color="var(--color-primary)" />
                          )}
                        </span>
                        {category.name}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <ChevronRight size={16} color="var(--color-text-muted)" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quick Navigation Links */}
              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '16px' }}>
                <div style={{ fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '8px', padding: '0 4px' }}>
                  Navigation
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                      padding: '9px 12px', borderRadius: 'var(--radius-md)',
                      fontSize: '14px', fontWeight: '600',
                      color: pathname === '/' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                      textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px'
                    }}
                  >
                    <Home size={16} /> Home
                  </Link>
                  <Link
                    href="/products?sale=true"
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                      padding: '9px 12px', borderRadius: 'var(--radius-md)',
                      fontSize: '14px', fontWeight: '600',
                      color: 'var(--color-primary)',
                      textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px'
                    }}
                  >
                    <Tag size={16} /> Special Offers & Sale
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                      padding: '9px 12px', borderRadius: 'var(--radius-md)',
                      fontSize: '14px', fontWeight: '600',
                      color: 'var(--color-text-secondary)',
                      textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px'
                    }}
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

      {/* ══════════════════════════════════════════
          MOBILE BOTTOM APP BAR
      ══════════════════════════════════════════ */}
      <nav id="mobile-bottombar" style={{
        display: 'none',
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        width: '100%',
        height: '58px',
        background: 'var(--color-primary)',
        boxShadow: '0 -3px 16px rgba(0, 0, 0, 0.12)',
      }}>
        {/* 4-Column Navigation Flex Container */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          width: '100%',
          height: '100%',
          padding: '0 4px',
        }}>
          {/* 1. HOME */}
          <Link href="/" style={bottomTab}>
            <Home size={20} strokeWidth={2.2} color="#ffffff" />
            <span style={bottomLabel}>HOME</span>
          </Link>

          {/* 2. PRODUCTS */}
          <Link href="/products" style={bottomTab}>
            <LayoutGrid size={20} strokeWidth={2.2} color="#ffffff" />
            <span style={bottomLabel}>PRODUCTS</span>
          </Link>

          {/* 3. CART (With dark circular count badge) */}
          <button
            type="button"
            onClick={openCart}
            style={{ ...bottomTab, background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShoppingBag size={20} strokeWidth={2.2} color="#ffffff" />
              <span style={{
                position: 'absolute',
                top: '-5px',
                right: '-8px',
                background: '#1e293b',
                color: '#ffffff',
                fontSize: '9px',
                fontWeight: '800',
                minWidth: '16px',
                height: '16px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1.5px solid var(--color-primary)',
                padding: '0 2px',
                lineHeight: 1,
              }}>
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            </div>
            <span style={bottomLabel}>CART</span>
          </button>

          {/* 4. SEARCH */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            style={{
              ...bottomTab,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <Search size={20} strokeWidth={2.2} color="#ffffff" />
            <span style={bottomLabel}>SEARCH</span>
          </button>
        </div>
      </nav>

      {/* Mobile Search Overlay */}
      {searchOpen && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 70,
            background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'flex-start', paddingTop: '75px',
            padding: '16px',
          }}
          onClick={() => setSearchOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', position: 'relative' }}
          >
            <form
              onSubmit={handleSearch}
              style={{ width: '100%', position: 'relative' }}
            >
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search T-Shirts, Shirts, Blazers, Jackets..."
                style={{
                  width: '100%', height: '48px',
                  padding: '0 48px 0 16px',
                  borderRadius: 'var(--radius-full)',
                  border: '2px solid var(--color-primary)',
                  background: 'var(--color-surface)',
                  fontSize: '15px', outline: 'none',
                  color: 'var(--color-text-primary)',
                  fontFamily: 'var(--font-body)',
                }}
              />
              <button
                type="submit"
                aria-label="Search"
                style={{
                  position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)',
                }}
              >
                <Search size={20} />
              </button>
            </form>

            {/* Mobile Search Results Dropdown */}
            {trimmedQuery && <SearchResultsDropdown isMobile />}
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        @media (min-width: 768px) {
          #desktop-navbar {
            display: block !important;
            position: sticky !important;
            top: 0 !important;
            z-index: 100 !important;
          }
          #mobile-topbar { display: none !important; }
          #mobile-bottombar { display: none !important; }
        }
        @media (max-width: 767px) {
          #desktop-navbar { display: none !important; }
          #mobile-topbar {
            display: block !important;
            position: relative !important;
            top: auto !important;
          }
          #mobile-bottombar { display: block !important; }
        }
      `}</style>
    </>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={null}>
      <NavbarContent />
    </Suspense>
  );
}

/* helpers */
const bottomTab: React.CSSProperties = {
  flex: 1,
  height: '100%',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '4px',
  textDecoration: 'none',
  padding: '6px 0 4px',
  transition: 'opacity var(--transition-fast)',
};

const bottomLabel: React.CSSProperties = {
  fontSize: '9.5px',
  fontWeight: '800',
  letterSpacing: '0.04em',
  color: '#ffffff',
  fontFamily: 'var(--font-display)',
  lineHeight: 1,
  whiteSpace: 'nowrap',
};
