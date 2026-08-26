'use client';

import { Star, StarHalf } from 'lucide-react';

interface ProductRatingProps {
  rating: number;
  reviewCount?: number;
  size?: number;
  showCount?: boolean;
}

export default function ProductRating({ rating, reviewCount, size = 16, showCount = true }: ProductRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <div style={{ display: 'flex', gap: '2px' }}>
        {Array.from({ length: 5 }).map((_, i) => {
          if (i < fullStars) return <Star key={i} size={size} fill="#f59e0b" color="#f59e0b" strokeWidth={0} />;
          if (i === fullStars && hasHalf) return <StarHalf key={i} size={size} fill="#f59e0b" color="#f59e0b" strokeWidth={0} />;
          return <Star key={i} size={size} fill="none" color="var(--color-border)" strokeWidth={1.5} />;
        })}
      </div>
      <span style={{ fontSize: size * 0.85, fontWeight: '600', color: 'var(--color-text-primary)' }}>{rating.toFixed(1)}</span>
      {showCount && reviewCount !== undefined && (
        <span style={{ fontSize: size * 0.8, color: 'var(--color-text-muted)' }}>({reviewCount} reviews)</span>
      )}
    </div>
  );
}
