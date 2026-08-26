import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/common/ProductCard';
import CategoryCard from '../components/common/CategoryCard';
import { ArrowLeft, Sparkles, SlidersHorizontal } from 'lucide-react';

export default function CategoryPage({ slug }) {
  const { categories, products, navigate } = useStore();
  const [sortBy, setSortBy] = useState('popular');

  const category = categories.find((c) => c.slug === slug) || categories[0];
  const categoryProducts = products.filter((p) => p.categorySlug === category.slug || p.category.toLowerCase().includes(category.name.toLowerCase().replace(' chips', '')));

  const otherCategories = categories.filter((c) => c.slug !== category.slug);

  const sortedProducts = [...categoryProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.variants[0].price - b.variants[0].price;
    if (sortBy === 'price-high') return b.variants[0].price - a.variants[0].price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return b.reviewCount - a.reviewCount;
  });

  return (
    <div className="category-page-wrapper" style={{ background: 'var(--bg-secondary)', minHeight: '80vh', paddingBottom: '64px' }}>
      {/* Category Hero Banner */}
      <div style={{ background: '#ffffff', borderBottom: '1px solid var(--border-light)', padding: '40px 0' }}>
        <div className="container">
          <button
            onClick={() => navigate('/shop')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
              marginBottom: '20px'
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to All Categories</span>
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px', alignItems: 'center' }}>
            <div>
              <span className="section-tag">{category.badge || 'Artisanal Collection'}</span>
              <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, marginBottom: '12px' }}>
                {category.name}
              </h1>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '540px' }}>
                {category.description}
              </p>
              <div style={{ marginTop: '16px', fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent-gold-dark)' }}>
                {sortedProducts.length} varieties in stock
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <img
                src={category.image}
                alt={category.name}
                style={{
                  maxHeight: '220px',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-md)',
                  objectFit: 'cover',
                  width: '100%',
                  maxWidth: '340px'
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid Area */}
      <div className="container" style={{ paddingTop: '36px' }}>
        {/* Sort Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            Showing all {sortedProducts.length} items
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#fff', padding: '8px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-medium)' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ border: 'none', background: 'transparent', fontWeight: 700, fontSize: '0.85rem', outline: 'none', cursor: 'pointer' }}
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Cards */}
        {sortedProducts.length === 0 ? (
          <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '48px', textAlign: 'center' }}>
            <p>No products currently available in this category.</p>
          </div>
        ) : (
          <div className="grid-4">
            {sortedProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        )}

        {/* Other Categories Recommendation */}
        <div style={{ marginTop: '64px', borderTop: '1px solid var(--border-light)', paddingTop: '48px' }}>
          <div className="section-header">
            <h2 className="section-title">Explore More Collections</h2>
            <p className="section-subtitle">Discover complementary snacks and flavors.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '16px' }}>
            {otherCategories.slice(0, 5).map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
