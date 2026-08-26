'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, SlidersHorizontal, X, Check, Filter, ChevronDown } from 'lucide-react';
import { useSearchParams, useRouter } from 'next/navigation';
import type { Product } from '@/types/product';
import type { Category } from '@/types/category';
import ProductGrid from '@/components/product/ProductGrid';

interface ProductsClientProps {
  products: Product[];
  categories: Category[];
}

type SortOption = 'default' | 'price-asc' | 'price-desc';

const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: 'Default', value: 'default' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
];

const MIN_PRICE = 0;
const MAX_PRICE = 5000;
const PRICE_STEP = 50;

const PRICE_PRESETS: { label: string; range: [number, number] }[] = [
  { label: 'All', range: [0, 5000] },
  { label: '< ৳1,000', range: [0, 1000] },
  { label: '৳1k - ৳2k', range: [1000, 2000] },
  { label: '৳2k - ৳3.5k', range: [2000, 3500] },
  { label: '৳3.5k+', range: [3500, 5000] },
];

export default function ProductsClient({ products, categories }: ProductsClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [search, setSearch] = useState(searchParams.get('search') ?? '');
  const [showNewOnly, setShowNewOnly] = useState(searchParams.get('filter') === 'new');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(searchParams.get('category') ?? null);
  const [priceRange, setPriceRange] = useState<[number, number]>([MIN_PRICE, MAX_PRICE]);
  const [sort, setSort] = useState<SortOption>('default');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [showOnSale, setShowOnSale] = useState(searchParams.get('sale') === 'true');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  // Close sort dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
        setSortDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Sync state with URL params when navigating
  useEffect(() => {
    const cat = searchParams.get('category');
    const s = searchParams.get('search');
    const f = searchParams.get('filter');
    const sale = searchParams.get('sale');

    setSelectedCategory(cat ?? null);
    setSearch(s ?? '');
    setShowNewOnly(f === 'new');
    setShowOnSale(sale === 'true');
  }, [searchParams]);

  // Lock body scroll when mobile filter is open
  useEffect(() => {
    if (filtersOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [filtersOpen]);

  const handleCategorySelect = (slug: string | null) => {
    setSelectedCategory(slug);
    const params = new URLSearchParams(searchParams.toString());
    if (slug) {
      params.set('category', slug);
    } else {
      params.delete('category');
    }
    router.replace(`/products?${params.toString()}`, { scroll: false });
  };

  const handleResetFilters = () => {
    setSelectedCategory(null);
    setPriceRange([MIN_PRICE, MAX_PRICE]);
    setShowOnSale(false);
    setShowNewOnly(false);
    setSearch('');
    router.replace('/products', { scroll: false });
  };

  const filtered = products
    .filter((p) => {
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const matches =
          p.name.toLowerCase().includes(q) ||
          (p.shortDescription && p.shortDescription.toLowerCase().includes(q)) ||
          (p.description && p.description.toLowerCase().includes(q)) ||
          (p.category && p.category.toLowerCase().includes(q)) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)));
        if (!matches) return false;
      }
      if (selectedCategory && p.categorySlug !== selectedCategory) return false;
      const price = p.discountPrice ?? p.price;
      if (price < priceRange[0] || price > priceRange[1]) return false;
      if (showOnSale && !p.isOnSale) return false;
      if (showNewOnly && !p.isNewArrival) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sort) {
        case 'price-asc': return (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price);
        case 'price-desc': return (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price);
        default: return 0;
      }
    });

  const activeFilterCount = (selectedCategory ? 1 : 0) + (showOnSale ? 1 : 0) + (showNewOnly ? 1 : 0) + (priceRange[0] > 0 || priceRange[1] < 30000 ? 1 : 0);

  const renderFilterContent = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Categories */}
      <div>
        <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>Category</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <button
            type="button"
            onClick={() => handleCategorySelect(null)}
            style={{
              padding: '8px 12px', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer', textAlign: 'left',
              background: !selectedCategory ? 'rgba(93, 97, 59, 0.12)' : 'transparent',
              color: !selectedCategory ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: !selectedCategory ? '700' : '500', fontSize: '13px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              transition: 'background var(--transition-fast)',
            }}
          >
            <span>All Categories</span>
          </button>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(isSelected ? null : cat.slug)}
                style={{
                  padding: '8px 12px', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer', textAlign: 'left',
                  background: isSelected ? 'rgba(93, 97, 59, 0.12)' : 'transparent',
                  color: isSelected ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  fontWeight: isSelected ? '700' : '500', fontSize: '13px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  transition: 'background var(--transition-fast)',
                }}
              >
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability Checkboxes */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '2px' }}>Availability</h4>
        {[
          { label: '⚡ On Sale', value: showOnSale, setter: setShowOnSale },
          { label: '✨ New Arrivals', value: showNewOnly, setter: setShowNewOnly },
        ].map(({ label, value, setter }) => (
          <label key={label} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '13px', color: 'var(--color-text-primary)' }}>
            <input
              type="checkbox"
              checked={value}
              onChange={(e) => setter(e.target.checked)}
              style={{ accentColor: 'var(--color-primary)', width: '16px', height: '16px', cursor: 'pointer' }}
            />
            {label}
          </label>
        ))}
      </div>

      {/* Price Range */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>
            Price Range
          </h4>
          <span style={{ fontSize: '12.5px', fontWeight: '700', color: 'var(--color-primary)' }}>
            ৳{priceRange[0].toLocaleString()} – ৳{priceRange[1].toLocaleString()}
          </span>
        </div>

        {/* Dual Slider Track */}
        <div className="range-slider-wrap">
          <div className="range-slider-track" />
          <div
            className="range-slider-progress"
            style={{
              left: `${(priceRange[0] / MAX_PRICE) * 100}%`,
              right: `${100 - (priceRange[1] / MAX_PRICE) * 100}%`,
            }}
          />
          <input
            type="range"
            min={MIN_PRICE}
            max={MAX_PRICE}
            step={PRICE_STEP}
            value={priceRange[0]}
            onChange={(e) => {
              const val = Math.min(Number(e.target.value), priceRange[1] - PRICE_STEP);
              setPriceRange([val, priceRange[1]]);
            }}
            className="range-slider-input min-slider"
            style={{ zIndex: priceRange[0] > MAX_PRICE - 1000 ? 5 : 3 }}
            aria-label="Minimum Price"
          />
          <input
            type="range"
            min={MIN_PRICE}
            max={MAX_PRICE}
            step={PRICE_STEP}
            value={priceRange[1]}
            onChange={(e) => {
              const val = Math.max(Number(e.target.value), priceRange[0] + PRICE_STEP);
              setPriceRange([priceRange[0], val]);
            }}
            className="range-slider-input max-slider"
            style={{ zIndex: 4 }}
            aria-label="Maximum Price"
          />
        </div>

        {/* Min / Max Range Limits */}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '2px', marginBottom: '10px' }}>
          <span>৳{MIN_PRICE.toLocaleString()}</span>
          <span>৳{MAX_PRICE.toLocaleString()}</span>
        </div>

        {/* Min / Max Editable Inputs */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '11px', color: 'var(--color-text-muted)', marginBottom: '3px', fontWeight: '600' }}>
              Min (৳)
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <span style={{ position: 'absolute', left: '8px', fontSize: '12px', color: 'var(--color-text-muted)', pointerEvents: 'none' }}>৳</span>
              <input
                type="number"
                min={MIN_PRICE}
                max={priceRange[1] - PRICE_STEP}
                step={PRICE_STEP}
                value={priceRange[0]}
                onChange={(e) => {
                  const num = Number(e.target.value);
                  if (!isNaN(num)) {
                    setPriceRange([Math.max(MIN_PRICE, Math.min(num, priceRange[1] - PRICE_STEP)), priceRange[1]]);
                  }
                }}
                className="input"
                style={{ fontSize: '12px', padding: '6px 6px 6px 20px', height: '32px', borderRadius: 'var(--radius-sm)' }}
              />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '11px', color: 'var(--color-text-muted)', marginBottom: '3px', fontWeight: '600' }}>
              Max (৳)
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <span style={{ position: 'absolute', left: '8px', fontSize: '12px', color: 'var(--color-text-muted)', pointerEvents: 'none' }}>৳</span>
              <input
                type="number"
                min={priceRange[0] + PRICE_STEP}
                max={MAX_PRICE}
                step={PRICE_STEP}
                value={priceRange[1]}
                onChange={(e) => {
                  const num = Number(e.target.value);
                  if (!isNaN(num)) {
                    setPriceRange([priceRange[0], Math.min(MAX_PRICE, Math.max(num, priceRange[0] + PRICE_STEP))]);
                  }
                }}
                className="input"
                style={{ fontSize: '12px', padding: '6px 6px 6px 20px', height: '32px', borderRadius: 'var(--radius-sm)' }}
              />
            </div>
          </div>
        </div>

        {/* Quick Filter Presets */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {PRICE_PRESETS.map((preset) => {
            const isPresetActive = priceRange[0] === preset.range[0] && priceRange[1] === preset.range[1];
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPriceRange(preset.range)}
                style={{
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-full)',
                  border: isPresetActive ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                  background: isPresetActive ? 'rgba(93, 97, 59, 0.16)' : 'var(--color-bg-secondary)',
                  color: isPresetActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  fontSize: '11px',
                  fontWeight: isPresetActive ? '700' : '500',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* ── Dynamic Category Pills Bar (Shown Only on Small Devices) ── */}
      <div
        className="no-scrollbar mobile-category-pills"
        style={{
          alignItems: 'center',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '14px',
          marginBottom: '16px',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        <button
          type="button"
          onClick={() => handleCategorySelect(null)}
          style={{
            padding: '7px 16px',
            borderRadius: 'var(--radius-full)',
            border: !selectedCategory ? '1.5px solid var(--color-primary)' : '1.5px solid var(--color-border)',
            background: !selectedCategory ? 'var(--color-primary)' : 'var(--color-surface)',
            color: !selectedCategory ? '#ffffff' : 'var(--color-text-primary)',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            transition: 'all var(--transition-fast)',
          }}
        >
          All
        </button>

        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.slug;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategorySelect(isSelected ? null : cat.slug)}
              style={{
                padding: '7px 14px',
                borderRadius: 'var(--radius-full)',
                border: isSelected ? '1.5px solid var(--color-primary)' : '1.5px solid var(--color-border)',
                background: isSelected ? 'var(--color-primary)' : 'var(--color-surface)',
                color: isSelected ? '#ffffff' : 'var(--color-text-primary)',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                transition: 'all var(--transition-fast)',
              }}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* ── Top Bar Header: 'All Products' Title + Sort By & Filters Row ── */}
      <div style={{ marginBottom: '18px' }}>
        {/* Page Title (Smaller & Light) + Active Search Tag */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
          <h1
            style={{
              margin: 0,
              fontSize: '14px',
              fontWeight: '500',
              fontFamily: 'var(--font-body)',
              color: 'var(--color-text-secondary)',
              textAlign: 'left',
              lineHeight: 1.2,
            }}
          >
            {selectedCategory
              ? categories.find((c) => c.slug === selectedCategory)?.name ?? 'All Products'
              : 'All Products'}
          </h1>

          {/* Active Search Tag from Navbar */}
          {search && (
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(93, 97, 59, 0.12)',
              border: '1px solid rgba(93, 97, 59, 0.25)',
              borderRadius: 'var(--radius-full)',
              padding: '2px 10px',
              fontSize: '12px',
              color: 'var(--color-primary)',
              fontWeight: '600',
            }}>
              <span>Search: &ldquo;{search}&rdquo;</span>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  const params = new URLSearchParams(searchParams.toString());
                  params.delete('search');
                  router.replace(`/products?${params.toString()}`, { scroll: false });
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: 0,
                }}
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            </div>
          )}
        </div>

        {/* Full-width Controls Row: Sort By (Left) and Filters (Right) with space-between */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: '12px' }}>
          {/* Sort By Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{
              fontSize: '13px',
              fontWeight: '500',
              color: 'var(--color-text-secondary)',
              whiteSpace: 'nowrap',
            }}>
              Sort by:
            </span>

            {/* Custom Premium Dropdown */}
            <div ref={sortDropdownRef} style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                style={{
                  height: '36px',
                  padding: '0 10px 0 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: sortDropdownOpen ? '1.5px solid var(--color-primary)' : '1.5px solid var(--color-border)',
                  background: 'var(--color-surface)',
                  color: sort !== 'default' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                  fontSize: '13px',
                  fontWeight: sort !== 'default' ? '600' : '500',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  boxShadow: sortDropdownOpen ? '0 0 0 3px rgba(93, 97, 59, 0.18)' : 'var(--shadow-xs)',
                  transition: 'all 0.2s ease',
                  minWidth: '130px',
                  justifyContent: 'space-between',
                }}
              >
                <span>
                  {sort === 'price-asc'
                    ? 'Price: Low to High'
                    : sort === 'price-desc'
                    ? 'Price: High to Low'
                    : 'Default'}
                </span>
                <ChevronDown
                  size={14}
                  style={{
                    transform: sortDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                    color: 'var(--color-text-secondary)',
                  }}
                />
              </button>

              {/* Popover Dropdown Menu */}
              {sortDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 6px)',
                    left: 0,
                    minWidth: '175px',
                    background: 'var(--color-surface)',
                    border: '1.5px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    boxShadow: 'var(--shadow-lg)',
                    zIndex: 40,
                    padding: '6px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                    animation: 'fadeIn 0.15s ease',
                  }}
                >
                  {SORT_OPTIONS.map((opt) => {
                    const isSelected = sort === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setSort(opt.value);
                          setSortDropdownOpen(false);
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '8px 12px',
                          borderRadius: 'var(--radius-xs)',
                          border: 'none',
                          background: isSelected ? 'rgba(93, 97, 59, 0.12)' : 'transparent',
                          color: isSelected ? 'var(--color-primary)' : 'var(--color-text-primary)',
                          fontSize: '13px',
                          fontWeight: isSelected ? '700' : '500',
                          textAlign: 'left',
                          cursor: 'pointer',
                          transition: 'background 0.15s ease, color 0.15s ease',
                          width: '100%',
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.background = 'var(--color-bg-secondary)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.background = 'transparent';
                          }
                        }}
                      >
                        <span>{opt.label}</span>
                        {isSelected && <Check size={14} color="var(--color-primary)" strokeWidth={2.5} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Filter Toggle Button */}
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="btn btn-secondary mobile-filter-btn"
            style={{
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '13px',
              padding: '0 12px',
              flexShrink: 0,
              borderRadius: 'var(--radius-sm)',
            }}
          >
            <SlidersHorizontal size={15} />
            Filters
            {activeFilterCount > 0 && (
              <span style={{
                background: 'var(--color-primary)',
                color: 'white',
                fontSize: '10px',
                fontWeight: '800',
                padding: '1px 6px',
                borderRadius: 'var(--radius-full)',
                lineHeight: 1.2,
              }}>
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* ── Main Layout: Desktop Sidebar + Product Grid ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '28px', alignItems: 'start' }}>
        {/* Desktop Sidebar */}
        <div className="desktop-filter-sidebar">
          <div className="filter-sidebar">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', fontFamily: 'var(--font-display)' }}>Filters</h3>
              {activeFilterCount > 0 && (
                <button
                  onClick={handleResetFilters}
                  style={{ fontSize: '12px', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600' }}
                >
                  Reset All
                </button>
              )}
            </div>
            {renderFilterContent()}
          </div>
        </div>

        {/* Product Results */}
        <div>
          <ProductGrid products={filtered} />
        </div>
      </div>

      {/* ── Mobile Filter Drawer Modal ── */}
      {filtersOpen && (
        <>
          <div
            onClick={() => setFiltersOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(9, 9, 11, 0.6)',
              backdropFilter: 'blur(4px)',
              zIndex: 90,
              animation: 'fadeIn 0.2s ease',
            }}
          />
          <aside
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: 'min(380px, 88vw)',
              background: 'var(--color-surface)',
              zIndex: 95,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 'var(--shadow-xl)',
              animation: 'slideInRight 0.25s ease',
            }}
          >
            {/* Drawer Header */}
            <div style={{
              padding: '16px 20px',
              borderBottom: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Filter size={16} color="var(--color-primary)" />
                <h3 style={{ fontSize: '16px', fontWeight: '800', fontFamily: 'var(--font-display)', margin: 0 }}>
                  Filters
                </h3>
              </div>
              <button
                onClick={() => setFiltersOpen(false)}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: 'var(--color-bg-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'var(--color-text-secondary)',
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Drawer Body */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
              {renderFilterContent()}
            </div>

            {/* Drawer Footer */}
            <div style={{
              padding: '14px 20px',
              borderTop: '1px solid var(--color-border)',
              display: 'flex',
              gap: '10px',
              background: 'var(--color-surface)',
            }}>
              <button
                onClick={handleResetFilters}
                className="btn btn-secondary"
                style={{ flex: 1, fontSize: '13px', padding: '10px' }}
              >
                Reset
              </button>
              <button
                onClick={() => setFiltersOpen(false)}
                className="btn btn-primary"
                style={{ flex: 1, fontSize: '13px', padding: '10px' }}
              >
                Apply
              </button>
            </div>
          </aside>
        </>
      )}

      <style>{`
        /* Smooth Dual Range Price Slider */
        .range-slider-wrap {
          position: relative;
          width: 100%;
          height: 28px;
          display: flex;
          align-items: center;
          margin: 4px 0;
        }
        .range-slider-track {
          position: absolute;
          left: 0;
          right: 0;
          height: 6px;
          border-radius: 9999px;
          background: var(--color-border);
          pointer-events: none;
        }
        .range-slider-progress {
          position: absolute;
          height: 6px;
          border-radius: 9999px;
          background: linear-gradient(90deg, var(--color-primary), var(--color-primary-dark));
          pointer-events: none;
        }
        .range-slider-input {
          position: absolute;
          left: 0;
          right: 0;
          width: 100%;
          height: 6px;
          background: transparent;
          pointer-events: none;
          -webkit-appearance: none;
          appearance: none;
          margin: 0;
          outline: none;
        }
        .range-slider-input::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #ffffff;
          border: 2.5px solid var(--color-primary);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);
          cursor: grab;
          pointer-events: auto;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .range-slider-input::-webkit-slider-thumb:hover {
          transform: scale(1.18);
          box-shadow: 0 0 0 5px rgba(93, 97, 59, 0.2);
        }
        .range-slider-input::-webkit-slider-thumb:active {
          cursor: grabbing;
          transform: scale(1.22);
          box-shadow: 0 0 0 7px rgba(93, 97, 59, 0.3);
        }
        .range-slider-input::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #ffffff;
          border: 2.5px solid var(--color-primary);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);
          cursor: grab;
          pointer-events: auto;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .range-slider-input::-moz-range-thumb:hover {
          transform: scale(1.18);
          box-shadow: 0 0 0 5px rgba(93, 97, 59, 0.2);
        }
        .range-slider-input::-moz-range-thumb:active {
          cursor: grabbing;
          transform: scale(1.22);
          box-shadow: 0 0 0 7px rgba(93, 97, 59, 0.3);
        }

        @media (min-width: 901px) {
          .mobile-filter-btn { display: none !important; }
          .mobile-category-pills { display: none !important; }
        }
        @media (max-width: 900px) {
          .desktop-filter-sidebar { display: none !important; }
          .mobile-category-pills { display: flex !important; }
          div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
