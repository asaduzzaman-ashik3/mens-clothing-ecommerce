'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// Light Cream & Deep Olive Fashion Palette
const BRAND_PALETTE = {
  id: 'hypertouch',
  primary: '#5D613B',           // Deep Olive (Primary Button)
  primaryDark: '#46492D',       // Dark Olive (Button Hover)
  primaryLight: '#7D8150',      // Olive Green
  accent: '#A8AA78',            // Light Olive Accent
  accentGold: '#A8AA78',
  bg: '#FAF9F5',                // Main Background — Ultra-Light Cream
  bgSecondary: '#F1F3E6',       // Soft Olive Section — Light Pale Olive
  navbarBg: '#FFFFFF',          // Navbar — Pure White / Crisp Ivory
  surface: '#FFFFFF',           // Product Card / Surface — Pure White
  surfaceElevated: '#FFFFFF',   // Elevated Surface — Pure White
  textPrimary: '#25261F',       // Primary Text — Charcoal
  textSecondary: '#6B6D5A',     // Secondary Text — Olive Gray
  textMuted: '#92947D',         // Muted Text — Soft Gray Olive
  textInverse: '#FFFFFF',       // Inverse Text — Pure White
  olive: '#7D8150',             // Primary Olive Green
  border: '#E2E2D3',            // Border — Soft Light Beige
  borderSubtle: '#EDEDE2',      // Soft Divider
  warmBeige: '#E2E2D3',         // Light Olive Beige
  sale: '#B96F55',              // Sale / Discount — Muted Terracotta
};

interface ThemeContextType {
  resolvedTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  const applyTheme = useCallback(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', 'light');
    root.setAttribute('data-color', BRAND_PALETTE.id);

    // Apply dynamic Warm Cream & Deep Olive CSS variables
    root.style.setProperty('--color-primary', BRAND_PALETTE.primary);
    root.style.setProperty('--color-primary-dark', BRAND_PALETTE.primaryDark);
    root.style.setProperty('--color-primary-light', BRAND_PALETTE.primaryLight);
    root.style.setProperty('--color-primary-hover', BRAND_PALETTE.primaryDark);
    root.style.setProperty('--color-accent', BRAND_PALETTE.accent);
    root.style.setProperty('--color-accent-gold', BRAND_PALETTE.accentGold);
    root.style.setProperty('--color-bg', BRAND_PALETTE.bg);
    root.style.setProperty('--color-bg-secondary', BRAND_PALETTE.bgSecondary);
    root.style.setProperty('--color-navbar-bg', BRAND_PALETTE.navbarBg);
    root.style.setProperty('--color-surface', BRAND_PALETTE.surface);
    root.style.setProperty('--color-surface-elevated', BRAND_PALETTE.surfaceElevated);
    root.style.setProperty('--color-text-primary', BRAND_PALETTE.textPrimary);
    root.style.setProperty('--color-text-secondary', BRAND_PALETTE.textSecondary);
    root.style.setProperty('--color-text-muted', BRAND_PALETTE.textMuted);
    root.style.setProperty('--color-text-inverse', BRAND_PALETTE.textInverse);
    root.style.setProperty('--color-olive', BRAND_PALETTE.olive);
    root.style.setProperty('--color-success', BRAND_PALETTE.olive);
    root.style.setProperty('--color-border', BRAND_PALETTE.border);
    root.style.setProperty('--color-border-subtle', BRAND_PALETTE.borderSubtle);
    root.style.setProperty('--color-warm-beige', BRAND_PALETTE.warmBeige);
    root.style.setProperty('--color-sale', BRAND_PALETTE.sale);
    root.style.setProperty('--color-discount', BRAND_PALETTE.sale);

    setResolvedTheme('light');
  }, []);

  useEffect(() => {
    applyTheme();
  }, [applyTheme]);

  return (
    <ThemeContext.Provider value={{ resolvedTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
