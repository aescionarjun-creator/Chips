import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import RatingStars from './RatingStars';
import Badge from './Badge';
import { Heart, Eye, ShoppingBag, Flame, Sparkles } from 'lucide-react';

export default function ProductCard({ product }) {
  const { navigate, addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const [selectedWeight, setSelectedWeight] = useState(product.variants[0]?.weight || '100g');

  const currentVariant = product.variants.find((v) => v.weight === selectedWeight) || product.variants[0];
  const isFav = isWishlisted(product.id);

  const handleCardClick = (e) => {
    // If click was on button or weight chip, don't navigate
    if (e.target.closest('button') || e.target.closest('.weight-chip')) return;
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="product-card" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      <div className="product-image-container">
        <img
          src={product.images[0]}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />

        {/* Badges */}
        <div className="product-badges">
          {product.isBestSeller && (
            <Badge variant="gold" icon={Sparkles}>Best Seller</Badge>
          )}
          {currentVariant?.discountPercent > 0 && (
            <Badge variant="sale">-{currentVariant.discountPercent}%</Badge>
          )}
          {product.spiceLevel === 'Fiery' || product.spiceLevel === 'Extreme' ? (
            <Badge variant="sale" icon={Flame}>{product.spiceLevel}</Badge>
          ) : null}
        </div>

        {/* Floating Quick Action Buttons */}
        <div className="product-actions">
          <button
            className={`btn-icon ${isFav ? 'btn-icon-active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={isFav ? 'Remove from wishlist' : 'Add to wishlist'}
            title="Wishlist"
          >
            <Heart size={18} fill={isFav ? 'currentColor' : 'none'} />
          </button>
          
          <button
            className="btn-icon"
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            aria-label="Quick preview product"
            title="Quick View"
          >
            <Eye size={18} />
          </button>
        </div>
      </div>

      <div className="product-body">
        <span className="product-category-tag">{product.category}</span>
        
        <h3 className="product-name" title={product.name}>
          {product.name}
        </h3>

        <div className="product-rating-row">
          <RatingStars rating={product.rating} count={product.reviewCount} />
        </div>

        {/* Weight Selector Chips */}
        <div className="product-weight-chips" onClick={(e) => e.stopPropagation()}>
          {product.variants.map((v) => (
            <button
              key={v.weight}
              type="button"
              className={`weight-chip ${selectedWeight === v.weight ? 'active' : ''}`}
              onClick={() => setSelectedWeight(v.weight)}
            >
              {v.weight}
            </button>
          ))}
        </div>

        {/* Bottom Price & Add to Cart */}
        <div className="product-bottom-row">
          <div className="price-box">
            <span className="price-current">₹{currentVariant.price}</span>
            {currentVariant.originalPrice > currentVariant.price && (
              <span className="price-original">₹{currentVariant.originalPrice}</span>
            )}
          </div>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, selectedWeight, 1);
            }}
            style={{ borderRadius: 'var(--radius-full)', padding: '7px 14px' }}
            aria-label={`Add ${product.name} ${selectedWeight} to cart`}
          >
            <ShoppingBag size={15} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
