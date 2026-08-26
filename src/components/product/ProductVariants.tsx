'use client';

import { useState } from 'react';
import type { ProductVariant } from '@/types/product';

interface ProductVariantsProps {
  variants: ProductVariant[];
  onSelect: (variant: ProductVariant) => void;
  selectedVariants: { [type: string]: ProductVariant };
}

export default function ProductVariants({ variants, onSelect, selectedVariants }: ProductVariantsProps) {
  const grouped = variants.reduce<{ [type: string]: ProductVariant[] }>((acc, v) => {
    if (!acc[v.type]) acc[v.type] = [];
    acc[v.type].push(v);
    return acc;
  }, {});

  const COLORS: { [key: string]: string } = {
    'Midnight Black': '#1a1a2e',
    'Pearl White': '#f8f8ff',
    'Navy Blue': '#001f5b',
    'Silver': '#c0c0c0',
    'Space Gray': '#4a4a55',
    'Sunset Orange': '#ff6b2b',
    'Royal Blue': '#2b4aff',
    'Emerald Green': '#10b981',
    'Black': '#111',
    'Dark Brown': '#3d2000',
    'Matte Black': '#1a1a1a',
    'Forest Green': '#166534',
    'Coral Orange': '#ff6b47',
    'Pure White': '#f9fafb',
    'Ivory Cream': '#fff8e7',
    'Soft Grey': '#9ca3af',
    'Core Black': '#111',
    'Cloud White': '#f1f5f9',
    'Charcoal Black': '#1f2937',
    'Olive Green': '#4d7c0f',
    'Olive': '#4d7c0f',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {Object.entries(grouped).map(([type, options]) => (
        <div key={type}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--color-text-secondary)', textTransform: 'capitalize' }}>
              {type.replace('_', ' ')}:
            </span>
            {selectedVariants[type] && (
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text-primary)' }}>
                {selectedVariants[type].value}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {options.map((variant) => {
              const isSelected = selectedVariants[type]?.id === variant.id;
              const isColor = type === 'color';
              const colorHex = isColor ? COLORS[variant.value] : null;

              if (isColor && colorHex) {
                return (
                  <button
                    key={variant.id}
                    onClick={() => variant.inStock && onSelect(variant)}
                    disabled={!variant.inStock}
                    title={variant.value}
                    style={{
                      width: '32px', height: '32px', borderRadius: '50%',
                      background: colorHex,
                      border: isSelected ? '3px solid var(--color-primary)' : '2px solid var(--color-border)',
                      cursor: variant.inStock ? 'pointer' : 'not-allowed',
                      opacity: variant.inStock ? 1 : 0.4,
                      transition: 'all var(--transition-fast)',
                      boxShadow: isSelected ? '0 0 0 2px white, 0 0 0 4px var(--color-primary)' : 'none',
                    }}
                  />
                );
              }

              return (
                <button
                  key={variant.id}
                  onClick={() => variant.inStock && onSelect(variant)}
                  disabled={!variant.inStock}
                  style={{
                    padding: '6px 14px', borderRadius: 'var(--radius-sm)',
                    fontSize: '13px', fontWeight: '600',
                    border: isSelected ? '2px solid var(--color-primary)' : '1.5px solid var(--color-border)',
                    background: isSelected ? 'rgba(249,115,22,0.08)' : 'var(--color-surface)',
                    color: isSelected ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                    cursor: variant.inStock ? 'pointer' : 'not-allowed',
                    opacity: variant.inStock ? 1 : 0.4,
                    textDecoration: !variant.inStock ? 'line-through' : 'none',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  {variant.value}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
