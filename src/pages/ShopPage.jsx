import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/common/ProductCard';
import { Filter, SlidersHorizontal, Search, X, ChevronDown, Check, Sparkles, Flame } from 'lucide-react';

export default function ShopPage() {
  const { products, categories } = useStore();

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSpice, setSelectedSpice] = useState('All');
  const [selectedWeight, setSelectedWeight] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popular');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Available spice levels and weights
  const spiceLevels = ['All', 'Mild', 'Medium', 'Fiery', 'Extreme'];
  const weightOptions = ['All', '50g', '100g', '200g', '500g'];

  // Filter & Sort Products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchCat = p.category.toLowerCase().includes(q);
          const matchFlavor = p.flavorProfile.toLowerCase().includes(q);
          if (!matchName && !matchCat && !matchFlavor) return false;
        }

        // Category
        if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;

        // Spice Level
        if (selectedSpice !== 'All' && p.spiceLevel !== selectedSpice) return false;

        // Weight
        if (selectedWeight !== 'All') {
          const hasWeight = p.variants.some((v) => v.weight.includes(selectedWeight));
          if (!hasWeight) return false;
        }

        // Price (check if min variant price <= maxPrice)
        const minVariantPrice = Math.min(...p.variants.map((v) => v.price));
        if (minVariantPrice > maxPrice) return false;

        // Rating
        if (p.rating < minRating) return false;

        // Stock
        if (inStockOnly && p.stock <= 0) return false;

        return true;
      })
      .sort((a, b) => {
        const minPriceA = Math.min(...a.variants.map((v) => v.price));
        const minPriceB = Math.min(...b.variants.map((v) => v.price));

        if (sortBy === 'price-low') return minPriceA - minPriceB;
        if (sortBy === 'price-high') return minPriceB - minPriceA;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'newest') return (b.id > a.id ? 1 : -1);
        // Popular default
        return b.reviewCount - a.reviewCount;
      });
  }, [products, searchQuery, selectedCategory, selectedSpice, selectedWeight, maxPrice, minRating, inStockOnly, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedSpice('All');
    setSelectedWeight('All');
    setMaxPrice(1000);
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('popular');
  };

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedCategory !== 'All' ||
    selectedSpice !== 'All' ||
    selectedWeight !== 'All' ||
    maxPrice < 1000 ||
    minRating > 0 ||
    inStockOnly;

  return (
    <div className="shop-page-wrapper" style={{ background: 'var(--bg-secondary)', minHeight: '80vh', padding: '36px 0 64px' }}>
      <div className="container">
        {/* Breadcrumb & Header */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
            <span>Home</span> / <strong style={{ color: 'var(--text-primary)' }}>Shop All Chips</strong>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
            <div>
              <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 900 }}>Gourmet Chips Catalog</h1>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                Showing {filteredProducts.length} handcrafted products
              </p>
            </div>

            {/* Top Bar Sort & Mobile Filter Toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="btn btn-secondary btn-sm"
                style={{ display: 'inline-flex', background: '#fff' }}
                id="mobile-filter-trigger"
              >
                <SlidersHorizontal size={16} />
                <span>Filters {hasActiveFilters && '•'}</span>
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#fff', padding: '8px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-medium)' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{ border: 'none', background: 'transparent', fontWeight: 700, fontSize: '0.85rem', outline: 'none', cursor: 'pointer' }}
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Top Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest Batches</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Active Filters:</span>
            {selectedCategory !== 'All' && (
              <span className="badge badge-dark" style={{ cursor: 'pointer' }} onClick={() => setSelectedCategory('All')}>
                {selectedCategory} <X size={12} />
              </span>
            )}
            {selectedSpice !== 'All' && (
              <span className="badge badge-sale" style={{ cursor: 'pointer' }} onClick={() => setSelectedSpice('All')}>
                Spice: {selectedSpice} <X size={12} />
              </span>
            )}
            {selectedWeight !== 'All' && (
              <span className="badge badge-gold" style={{ cursor: 'pointer' }} onClick={() => setSelectedWeight('All')}>
                Weight: {selectedWeight} <X size={12} />
              </span>
            )}
            {maxPrice < 1000 && (
              <span className="badge badge-gold" style={{ cursor: 'pointer' }} onClick={() => setMaxPrice(1000)}>
                Max: ₹{maxPrice} <X size={12} />
              </span>
            )}
            <button
              onClick={resetFilters}
              style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-paprika)', marginLeft: '6px' }}
            >
              Reset All
            </button>
          </div>
        )}

        {/* Main 2-Column Layout (Sidebar Filters + Grid) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '28px' }}>
          {/* Desktop Filter Sidebar */}
          <aside className="shop-sidebar" style={{ gridColumn: 'span 3', display: 'none' }}>
            <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-light)', position: 'sticky', top: '90px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Refine Selection</h3>
                {hasActiveFilters && (
                  <button onClick={resetFilters} style={{ fontSize: '0.78rem', color: 'var(--accent-paprika)', fontWeight: 600 }}>
                    Clear
                  </button>
                )}
              </div>

              {/* In-Store Search */}
              <div style={{ marginBottom: '22px' }}>
                <label className="form-label" style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Search Flavors</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    placeholder="Search by keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="form-input"
                    style={{ paddingLeft: '34px', fontSize: '0.85rem' }}
                  />
                  <Search size={16} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                </div>
              </div>

              {/* Category Filter */}
              <div style={{ marginBottom: '22px' }}>
                <label className="form-label" style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Category</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {['All', ...categories.map((c) => c.name)].map((catName) => (
                    <button
                      key={catName}
                      onClick={() => setSelectedCategory(catName)}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '6px 10px',
                        borderRadius: 'var(--radius-sm)',
                        background: selectedCategory === catName ? 'var(--accent-gold-light)' : 'transparent',
                        color: selectedCategory === catName ? 'var(--accent-gold-dark)' : 'var(--text-secondary)',
                        fontWeight: selectedCategory === catName ? 700 : 500,
                        fontSize: '0.85rem',
                        textAlign: 'left'
                      }}
                    >
                      <span>{catName}</span>
                      {selectedCategory === catName && <Check size={14} />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Spice Meter */}
              <div style={{ marginBottom: '22px' }}>
                <label className="form-label" style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Spice Level</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {spiceLevels.map((spice) => (
                    <button
                      key={spice}
                      onClick={() => setSelectedSpice(spice)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        border: selectedSpice === spice ? '1px solid var(--accent-paprika)' : '1px solid var(--border-medium)',
                        background: selectedSpice === spice ? 'var(--accent-paprika-light)' : '#ffffff',
                        color: selectedSpice === spice ? 'var(--accent-paprika)' : 'var(--text-secondary)'
                      }}
                    >
                      {spice}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Slider */}
              <div style={{ marginBottom: '22px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <label className="form-label" style={{ margin: 0, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Max Price</label>
                  <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>₹{maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="1000"
                  step="20"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-gold)' }}
                />
              </div>

              {/* In Stock Toggle */}
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    style={{ accentColor: 'var(--accent-green)', width: '16px', height: '16px' }}
                  />
                  <span>In Stock Only</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Product Grid Area */}
          <main style={{ gridColumn: 'span 12' }} className="shop-grid-container">
            {filteredProducts.length === 0 ? (
              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '64px 20px', textAlign: 'center', border: '1px solid var(--border-light)' }}>
                <span style={{ fontSize: '3rem', display: 'block', marginBottom: '12px' }}>🔍</span>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>No Crunchy Matches Found</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                  Try relaxing your search terms, adjusting the price slider, or resetting the filters.
                </p>
                <button onClick={resetFilters} className="btn btn-primary">
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Filter Sheet */}
      {isMobileFilterOpen && (
        <div className="drawer-overlay" onClick={() => setIsMobileFilterOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '380px', padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Filters & Refinements</h3>
              <button onClick={() => setIsMobileFilterOpen(false)} className="btn-icon">
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto', flex: 1 }}>
              {/* Category */}
              <div>
                <label className="form-label">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="form-select"
                >
                  <option value="All">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Spice */}
              <div>
                <label className="form-label">Spice Level</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {spiceLevels.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSpice(s)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        border: selectedSpice === s ? '1px solid var(--accent-paprika)' : '1px solid var(--border-medium)',
                        background: selectedSpice === s ? 'var(--accent-paprika-light)' : '#ffffff',
                        color: selectedSpice === s ? 'var(--accent-paprika)' : 'inherit'
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <label className="form-label" style={{ margin: 0 }}>Max Price</label>
                  <strong>₹{maxPrice}</strong>
                </div>
                <input
                  type="range"
                  min="40"
                  max="1000"
                  step="20"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-gold)' }}
                />
              </div>

              {/* Stock */}
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  style={{ accentColor: 'var(--accent-green)', width: '18px', height: '18px' }}
                />
                <span>In Stock Only</span>
              </label>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
              <button onClick={resetFilters} className="btn btn-secondary" style={{ flex: 1 }}>
                Reset
              </button>
              <button onClick={() => setIsMobileFilterOpen(false)} className="btn btn-primary" style={{ flex: 2 }}>
                Apply ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Responsive CSS */}
      <style>{`
        @media (min-width: 900px) {
          .shop-sidebar { display: block !important; }
          .shop-grid-container { grid-column: span 9 !important; }
          #mobile-filter-trigger { display: none !important; }
        }
      `}</style>
    </div>
  );
}
