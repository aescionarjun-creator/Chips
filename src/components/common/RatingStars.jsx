import React from 'react';
import { Star } from 'lucide-react';

export default function RatingStars({ rating = 5, count, showNumber = true, size = 14 }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.4;

  return (
    <div className="rating-stars" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < fullStars || (i === fullStars && hasHalfStar) ? 'star-filled' : 'star-empty'}
          style={{ fill: i < fullStars ? '#f59e0b' : 'none' }}
        />
      ))}
      {showNumber && (
        <span style={{ fontWeight: 600, fontSize: '0.8rem', marginLeft: 4, color: 'var(--text-primary)' }}>
          {rating.toFixed(1)}
        </span>
      )}
      {count !== undefined && (
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginLeft: 2 }}>
          ({count})
        </span>
      )}
    </div>
  );
}
