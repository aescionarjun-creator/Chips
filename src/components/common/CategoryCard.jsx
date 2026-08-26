import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ArrowRight } from 'lucide-react';

export default function CategoryCard({ category }) {
  const { navigate } = useStore();

  return (
    <div
      className="category-card"
      onClick={() => navigate(`/category/${category.slug}`)}
      style={{ cursor: 'pointer' }}
    >
      <div className="category-icon-wrapper">
        <img src={category.image} alt={category.name} className="category-image" loading="lazy" />
      </div>
      <h3 className="category-name">{category.name}</h3>
      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '12px', minHeight: '38px' }}>
        {category.description}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-gold-dark)', marginTop: 'auto' }}>
        <span>Explore range</span>
        <ArrowRight size={14} />
      </div>
    </div>
  );
}
