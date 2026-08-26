import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../../context/StoreContext';
import { Search, X, ArrowRight, Flame, Sparkles } from 'lucide-react';
import RatingStars from './RatingStars';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, products, categories, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const filteredProducts = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.flavorProfile.toLowerCase().includes(query.toLowerCase()) ||
          p.spiceLevel.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const filteredCategories = query.trim()
    ? categories.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  const popularSearches = ['Peri Peri', 'Banana Chips', 'Himalayan Salt', 'Truffle', 'Chaat Masala', 'Ghost Pepper', 'Party Combo'];

  const handleProductSelect = (productId) => {
    setIsSearchOpen(false);
    navigate(`/product/${productId}`);
  };

  const handleCategorySelect = (slug) => {
    setIsSearchOpen(false);
    navigate(`/category/${slug}`);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsSearchOpen(false)} style={{ alignItems: 'flex-start', paddingTop: '60px' }}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '680px', padding: '24px' }}>
        {/* Search Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '2px solid var(--accent-gold)', paddingBottom: '14px' }}>
          <Search size={22} style={{ color: 'var(--accent-gold-dark)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search crunchy chips, flavours, spice levels..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontSize: '1.15rem',
              fontWeight: 500,
              background: 'transparent'
            }}
          />
          {query && (
            <button onClick={() => setQuery('')} style={{ color: '#9ca3af' }}>
              <X size={18} />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            style={{
              padding: '6px 12px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-secondary)',
              fontSize: '0.8rem',
              fontWeight: 600
            }}
          >
            ESC
          </button>
        </div>

        {/* Popular Tags when search is empty */}
        {!query.trim() && (
          <div style={{ marginTop: '20px' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px', letterSpacing: '0.05em' }}>
              Popular Searches
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
              {popularSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-light)',
                    fontSize: '0.85rem',
                    color: 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <span>{term}</span>
                </button>
              ))}
            </div>

            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px', letterSpacing: '0.05em' }}>
              Explore Collections
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '10px' }}>
              {categories.map((c) => (
                <div
                  key={c.id}
                  onClick={() => handleCategorySelect(c.slug)}
                  style={{
                    padding: '10px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-light)',
                    cursor: 'pointer',
                    textAlign: 'center',
                    fontSize: '0.85rem',
                    fontWeight: 600
                  }}
                >
                  {c.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Search Results */}
        {query.trim() && (
          <div style={{ marginTop: '20px', maxHeight: '55vh', overflowY: 'auto' }}>
            {filteredCategories.length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  Matching Categories
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {filteredCategories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => handleCategorySelect(c.slug)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--accent-gold-light)',
                        color: 'var(--accent-gold-dark)',
                        fontWeight: 700,
                        fontSize: '0.82rem'
                      }}
                    >
                      {c.name} ({c.itemCount} items) →
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
              Products ({filteredProducts.length})
            </div>

            {filteredProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '30px 10px', color: 'var(--text-secondary)' }}>
                <p style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '6px' }}>No exact crunch matches for "{query}"</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Try searching for "Salted", "Peri Peri", "Masala" or browse all products in our shop.</p>
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    navigate('/shop');
                  }}
                  className="btn btn-primary btn-sm"
                  style={{ marginTop: '16px' }}
                >
                  Explore All Products
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => handleProductSelect(p.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '10px 14px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-secondary)',
                      cursor: 'pointer',
                      transition: 'background var(--transition-fast)'
                    }}
                  >
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      style={{ width: '48px', height: '48px', objectFit: 'contain', background: '#fff', borderRadius: 'var(--radius-xs)', padding: '2px' }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-gold-dark)' }}>{p.category}</div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)' }}>{p.name}</div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '2px' }}>
                        <span style={{ fontSize: '0.88rem', fontWeight: 800 }}>₹{p.variants[0]?.price}</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>• {p.flavorProfile}</span>
                      </div>
                    </div>
                    <ArrowRight size={16} style={{ color: 'var(--text-muted)' }} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
