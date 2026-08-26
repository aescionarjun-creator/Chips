import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import RatingStars from './RatingStars';
import Badge from './Badge';
import { X, ShoppingBag, Heart, Check, Flame, ArrowRight, Plus, Minus, Sparkles } from 'lucide-react';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted, navigate } = useStore();
  const [selectedWeight, setSelectedWeight] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const currentWeight = selectedWeight || product.variants[0]?.weight || '100g';
  const variant = product.variants.find((v) => v.weight === currentWeight) || product.variants[0];
  const isFav = isWishlisted(product.id);

  const handleClose = () => {
    setQuickViewProduct(null);
    setSelectedWeight('');
    setActiveImageIndex(0);
    setQuantity(1);
  };

  const handleAddToCart = () => {
    addToCart(product, currentWeight, quantity);
    handleClose();
  };

  const handleGoToProduct = () => {
    handleClose();
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '820px' }}>
        <button
          onClick={handleClose}
          className="btn-icon"
          style={{ position: 'absolute', top: 16, right: 16, zIndex: 10, background: '#f5f5f4' }}
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', padding: '24px' }}>
          {/* Gallery Column */}
          <div>
            <div style={{ background: '#fbf9f4', borderRadius: 'var(--radius-lg)', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', marginBottom: '12px' }}>
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
              />
            </div>
            {product.images.length > 1 && (
              <div style={{ display: 'flex', gap: '8px' }}>
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: 'var(--radius-sm)',
                      border: idx === activeImageIndex ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)',
                      overflow: 'hidden',
                      padding: '4px',
                      background: '#fff'
                    }}
                  >
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Column */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '8px' }}>
              <span className="product-category-tag" style={{ margin: 0 }}>{product.category}</span>
              {product.isBestSeller && <Badge variant="gold" icon={Sparkles}>Best Seller</Badge>}
              {product.spiceLevel === 'Fiery' || product.spiceLevel === 'Extreme' ? (
                <Badge variant="sale" icon={Flame}>{product.spiceLevel}</Badge>
              ) : null}
            </div>

            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>{product.name}</h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <RatingStars rating={product.rating} count={product.reviewCount} />
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-green)', fontWeight: 600 }}>• In Stock ({product.stock} bags left)</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '14px' }}>
              <span style={{ fontSize: '1.6rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>₹{variant.price}</span>
              {variant.originalPrice > variant.price && (
                <>
                  <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '1rem' }}>₹{variant.originalPrice}</span>
                  <Badge variant="sale">Save {variant.discountPercent}%</Badge>
                </>
              )}
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
              {product.tagline || product.description.slice(0, 140) + '...'}
            </p>

            {/* Weight variant options */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)' }}>
                SELECT PACK SIZE:
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {product.variants.map((v) => (
                  <button
                    key={v.weight}
                    type="button"
                    onClick={() => setSelectedWeight(v.weight)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 'var(--radius-sm)',
                      border: currentWeight === v.weight ? '2px solid var(--accent-dark)' : '1px solid var(--border-medium)',
                      background: currentWeight === v.weight ? 'var(--accent-dark)' : '#fff',
                      color: currentWeight === v.weight ? '#fff' : 'var(--text-primary)',
                      fontWeight: 600,
                      fontSize: '0.85rem'
                    }}
                  >
                    {v.weight} - ₹{v.price}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-full)', background: '#fff' }}>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{ padding: '8px 14px' }}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span style={{ fontWeight: 700, minWidth: '24px', textAlign: 'center', fontSize: '0.95rem' }}>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  style={{ padding: '8px 14px' }}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleAddToCart}
                style={{ flex: 1 }}
              >
                <ShoppingBag size={18} />
                <span>Add to Cart • ₹{variant.price * quantity}</span>
              </button>

              <button
                type="button"
                className={`btn-icon ${isFav ? 'btn-icon-active' : ''}`}
                onClick={() => toggleWishlist(product.id)}
                aria-label="Wishlist"
              >
                <Heart size={18} fill={isFav ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* View Full Product Page Link */}
            <button
              onClick={handleGoToProduct}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--accent-gold-dark)',
                marginTop: 'auto'
              }}
            >
              <span>View full nutrition facts & all customer reviews</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
