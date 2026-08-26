import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import RatingStars from '../components/common/RatingStars';
import Badge from '../components/common/Badge';
import ProductCard from '../components/common/ProductCard';
import {
  Heart,
  ShoppingBag,
  Zap,
  Truck,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Flame,
  Plus,
  Minus,
  Check,
  Share2,
  ThumbsUp,
  MessageSquare,
  Package
} from 'lucide-react';

export default function ProductDetailsPage({ productId }) {
  const {
    products,
    reviews,
    addToCart,
    toggleWishlist,
    isWishlisted,
    addReview,
    addToast,
    navigate
  } = useStore();

  const product = products.find((p) => p.id === productId) || products[0];

  const [activeImage, setActiveImage] = useState(0);
  const [selectedWeight, setSelectedWeight] = useState(product.variants[0]?.weight || '100g');
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState(null);
  const [activeTab, setActiveTab] = useState('description'); // 'description' | 'nutrition' | 'ingredients' | 'reviews'

  // Review Form state
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  const currentVariant = product.variants.find((v) => v.weight === selectedWeight) || product.variants[0];
  const isFav = isWishlisted(product.id);

  const productReviews = reviews.filter((r) => r.productId === product.id || r.productName === product.name);
  const relatedProducts = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    const pin = pincode.trim();
    if (!pin || pin.length !== 6 || isNaN(pin)) {
      setPincodeStatus({ valid: false, message: 'Please enter a valid 6-digit Indian PIN code.' });
      return;
    }
    const firstDigit = parseInt(pin.charAt(0), 10);
    if (firstDigit < 1 || firstDigit > 8) {
      setPincodeStatus({ valid: false, message: 'Sorry, express delivery is currently not available for this PIN code.' });
      return;
    }
    setPincodeStatus({
      valid: true,
      message: `⚡ Express Delivery available! Expected by tomorrow evening.`
    });
  };

  const handleAddToCart = () => {
    addToCart(product, selectedWeight, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedWeight, quantity);
    navigate('/checkout');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast('Link copied to clipboard! 📋', 'success');
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!newReviewAuthor || !newReviewComment) {
      addToast('Please fill all review fields', 'error');
      return;
    }

    addReview({
      productId: product.id,
      productName: product.name,
      author: newReviewAuthor,
      location: 'Verified Customer',
      rating: Number(newReviewRating),
      title: newReviewTitle || 'Crispy & Delicious!',
      comment: newReviewComment
    });

    setNewReviewAuthor('');
    setNewReviewTitle('');
    setNewReviewComment('');
    setShowReviewForm(false);
  };

  return (
    <div className="product-details-wrapper" style={{ background: 'var(--bg-secondary)', minHeight: '90vh', padding: '36px 0 64px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span> /{' '}
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/shop')}>Shop</span> /{' '}
          <span style={{ cursor: 'pointer' }} onClick={() => navigate(`/category/${product.categorySlug}`)}>{product.category}</span> /{' '}
          <strong style={{ color: 'var(--text-primary)' }}>{product.name}</strong>
        </div>

        {/* Main Product Hero Box (Gallery + Summary) */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-light)',
            padding: 'clamp(20px, 4vw, 40px)',
            boxShadow: 'var(--shadow-sm)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'clamp(28px, 4vw, 56px)',
            marginBottom: '40px'
          }}
        >
          {/* Column 1: Image Gallery */}
          <div>
            <div
              style={{
                background: '#fbf9f4',
                borderRadius: 'var(--radius-lg)',
                padding: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '380px',
                marginBottom: '16px',
                border: '1px solid var(--border-light)',
                position: 'relative'
              }}
            >
              <img
                src={product.images[activeImage] || product.images[0]}
                alt={product.name}
                style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
              />

              <div style={{ position: 'absolute', top: 16, left: 16 }}>
                {product.isBestSeller && <Badge variant="gold" icon={Sparkles}>Best Seller</Badge>}
              </div>
            </div>

            {/* Thumbnail Row */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: 'var(--radius-md)',
                    border: activeImage === idx ? '2px solid var(--accent-gold)' : '1px solid var(--border-medium)',
                    background: '#fff',
                    padding: '6px',
                    overflow: 'hidden',
                    cursor: 'pointer'
                  }}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </button>
              ))}
            </div>
          </div>

          {/* Column 2: Product Buy Box */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <span className="product-category-tag" style={{ margin: 0 }}>{product.category}</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={handleShare} className="btn-icon" aria-label="Share product" title="Share">
                  <Share2 size={16} />
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`btn-icon ${isFav ? 'btn-icon-active' : ''}`}
                  aria-label="Wishlist"
                  title="Wishlist"
                >
                  <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>

            <h1 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', fontWeight: 900, marginBottom: '10px' }}>
              {product.name}
            </h1>

            {/* Rating Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <RatingStars rating={product.rating} count={product.reviewCount} />
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>• SKU: {product.sku}</span>
              <span style={{ fontSize: '0.82rem', color: 'var(--accent-green)', fontWeight: 700 }}>
                • In Stock ({product.stock} bags ready to ship)
              </span>
            </div>

            {/* Price Box */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '18px', padding: '12px 18px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', width: 'fit-content' }}>
              <span style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
                ₹{currentVariant.price}
              </span>
              {currentVariant.originalPrice > currentVariant.price && (
                <>
                  <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                    ₹{currentVariant.originalPrice}
                  </span>
                  <Badge variant="sale">Save {currentVariant.discountPercent}% OFF</Badge>
                </>
              )}
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}> (Inclusive of all taxes)</span>
            </div>

            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '22px' }}>
              {product.description}
            </p>

            {/* Weight Size Selector */}
            <div style={{ marginBottom: '22px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '10px' }}>
                Select Net Weight: <span style={{ color: 'var(--accent-gold-dark)' }}>{selectedWeight}</span>
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {product.variants.map((v) => (
                  <button
                    key={v.weight}
                    type="button"
                    onClick={() => setSelectedWeight(v.weight)}
                    style={{
                      padding: '10px 18px',
                      borderRadius: 'var(--radius-md)',
                      border: selectedWeight === v.weight ? '2px solid var(--accent-dark)' : '1px solid var(--border-medium)',
                      background: selectedWeight === v.weight ? 'var(--accent-dark)' : '#ffffff',
                      color: selectedWeight === v.weight ? '#ffffff' : 'var(--text-primary)',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <span>{v.weight}</span>
                    <span style={{ opacity: selectedWeight === v.weight ? 0.9 : 0.6, fontSize: '0.8rem' }}>₹{v.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector & Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--border-medium)', borderRadius: 'var(--radius-full)', background: '#fff', height: '48px' }}>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{ padding: '0 16px', height: '100%' }}
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span style={{ fontWeight: 800, minWidth: '28px', textAlign: 'center', fontSize: '1.05rem' }}>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  style={{ padding: '0 16px', height: '100%' }}
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="btn btn-secondary btn-lg"
                style={{ flex: '1 1 180px', height: '48px' }}
              >
                <ShoppingBag size={18} />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="btn btn-primary btn-lg"
                style={{ flex: '1 1 180px', height: '48px', background: 'var(--accent-dark)' }}
              >
                <Zap size={18} />
                <span>Buy Now • ₹{currentVariant.price * quantity}</span>
              </button>
            </div>

            {/* Pincode Delivery Check */}
            <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px' }}>
                <Truck size={16} style={{ color: 'var(--accent-gold-dark)' }} />
                <span>Check Delivery Availability</span>
              </div>
              <form onSubmit={handlePincodeCheck} style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  placeholder="Enter 6-digit Pincode"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-medium)',
                    fontSize: '0.88rem'
                  }}
                />
                <button type="submit" className="btn btn-secondary btn-sm">
                  Verify
                </button>
              </form>
              {pincodeStatus && (
                <div style={{ fontSize: '0.82rem', marginTop: '6px', fontWeight: 600, color: pincodeStatus.valid ? 'var(--accent-green)' : 'var(--accent-paprika)' }}>
                  {pincodeStatus.message}
                </div>
              )}
            </div>

            {/* Guarantee Pills */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={16} style={{ color: 'var(--accent-green)' }} />
                <span>100% Food-Grade Safe</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <RotateCcw size={16} style={{ color: 'var(--accent-green)' }} />
                <span>Free Replacement on Crushed Bags</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs Section (Description, Nutrition, Ingredients, Reviews) */}
        <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-light)', padding: 'clamp(20px, 4vw, 36px)', marginBottom: '48px' }}>
          {/* Tab Navigation */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-light)', gap: '24px', overflowX: 'auto', marginBottom: '28px' }}>
            {[
              { key: 'description', label: 'Description & Crunch Profile' },
              { key: 'nutrition', label: 'Nutritional Facts' },
              { key: 'ingredients', label: 'Ingredients & Sourcing' },
              { key: 'reviews', label: `Customer Reviews (${productReviews.length})` }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  padding: '12px 0',
                  fontSize: '0.95rem',
                  fontWeight: activeTab === tab.key ? 800 : 600,
                  color: activeTab === tab.key ? 'var(--accent-gold-dark)' : 'var(--text-secondary)',
                  borderBottom: activeTab === tab.key ? '3px solid var(--accent-gold)' : '3px solid transparent',
                  whiteSpace: 'nowrap',
                  transition: 'all var(--transition-fast)'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Description */}
          {activeTab === 'description' && (
            <div style={{ lineHeight: 1.7, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '12px', color: 'var(--text-primary)' }}>
                About this Crunch
              </h3>
              <p style={{ marginBottom: '16px' }}>{product.description}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', background: 'var(--bg-secondary)', padding: '20px', borderRadius: 'var(--radius-lg)' }}>
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>Flavor Profile:</strong>
                  <div>{product.flavorProfile}</div>
                </div>
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>Spice Level:</strong>
                  <div>{product.spiceLevel}</div>
                </div>
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>Storage Instructions:</strong>
                  <div>{product.storage}</div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Nutrition */}
          {activeTab === 'nutrition' && (
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '12px' }}>
                Nutrition Information (Per Serving: {product.nutrition?.servingSize || '30g'})
              </h3>
              <div style={{ maxWidth: '480px', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border-light)', background: 'var(--bg-secondary)' }}>
                      <td style={{ padding: '10px 14px', fontWeight: 700 }}>Energy / Calories</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right', fontWeight: 800 }}>{product.nutrition?.calories}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '10px 14px' }}>Total Fat</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right' }}>{product.nutrition?.totalFat}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '10px 14px', paddingLeft: '24px', color: 'var(--text-muted)' }}>Saturated Fat</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right' }}>{product.nutrition?.saturatedFat}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '10px 14px', paddingLeft: '24px', color: 'var(--text-muted)' }}>Trans Fat</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right', fontWeight: 700, color: 'var(--accent-green)' }}>{product.nutrition?.transFat}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '10px 14px' }}>Total Carbohydrates</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right' }}>{product.nutrition?.carbohydrates}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '10px 14px' }}>Dietary Protein</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right' }}>{product.nutrition?.protein}</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '10px 14px' }}>Sodium</td>
                      <td style={{ padding: '10px 14px', textAlign: 'right' }}>{product.nutrition?.sodium}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 3: Ingredients */}
          {activeTab === 'ingredients' && (
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '12px' }}>Ingredients</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                We believe in total radical transparency. Every ingredient is 100% natural and responsibly sourced.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {product.ingredients?.map((ing, i) => (
                  <span
                    key={i}
                    style={{
                      background: 'var(--bg-secondary)',
                      padding: '8px 14px',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid var(--border-light)',
                      fontSize: '0.88rem',
                      fontWeight: 600
                    }}
                  >
                    ✓ {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Reviews */}
          {activeTab === 'reviews' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Customer Reviews</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                    <RatingStars rating={product.rating} count={product.reviewCount} size={18} />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Based on {product.reviewCount} customer ratings</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="btn btn-primary btn-sm"
                >
                  <MessageSquare size={16} />
                  <span>{showReviewForm ? 'Cancel Review' : 'Write a Review'}</span>
                </button>
              </div>

              {/* Review Submission Form */}
              {showReviewForm && (
                <form
                  onSubmit={handleSubmitReview}
                  style={{
                    background: 'var(--bg-secondary)',
                    padding: '24px',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-light)',
                    marginBottom: '32px'
                  }}
                >
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Share Your Crunch Experience</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '14px' }}>
                    <div>
                      <label className="form-label">Your Name</label>
                      <input
                        type="text"
                        required
                        className="form-input"
                        placeholder="e.g. Ramesh K."
                        value={newReviewAuthor}
                        onChange={(e) => setNewReviewAuthor(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="form-label">Rating</label>
                      <select
                        className="form-select"
                        value={newReviewRating}
                        onChange={(e) => setNewReviewRating(e.target.value)}
                      >
                        <option value={5}>5 Stars - Outstanding Crunch!</option>
                        <option value={4}>4 Stars - Very Tasty</option>
                        <option value={3}>3 Stars - Decent</option>
                        <option value={2}>2 Stars - Needs Improvement</option>
                        <option value={1}>1 Star - Not For Me</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Review Headline</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Best Peri Peri chips I have tasted!"
                      value={newReviewTitle}
                      onChange={(e) => setNewReviewTitle(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Detailed Comments</label>
                    <textarea
                      rows={3}
                      required
                      className="form-textarea"
                      placeholder="Describe the crunch, flavor balance, oil lightness..."
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn btn-gold btn-sm">
                    Submit Review
                  </button>
                </form>
              )}

              {/* Review Items */}
              {productReviews.length === 0 ? (
                <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  Be the first to review {product.name}!
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {productReviews.map((rev) => (
                    <div
                      key={rev.id}
                      style={{
                        padding: '18px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light)',
                        background: '#ffffff'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <RatingStars rating={rev.rating} count={null} />
                          <strong style={{ fontSize: '0.92rem' }}>{rev.title}</strong>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rev.date}</span>
                      </div>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                        {rev.comment}
                      </p>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span>By <strong>{rev.author}</strong></span>
                        {rev.verified && <span style={{ color: 'var(--accent-green)', fontWeight: 600 }}>✓ Verified Buyer</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Frequently Bought Together Bundle Builder */}
        <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-light)', padding: 'clamp(20px, 4vw, 36px)', marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Sparkles size={18} style={{ color: 'var(--accent-gold-dark)' }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0 }}>Frequently Bought Together</h3>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Snackers who loved this crunch also paired it with these bestselling varieties. Bundle and save an extra 10%!
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              {/* Main Product */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-secondary)', padding: '12px 16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
                <img src={product.images[0]} alt="" style={{ width: '48px', height: '48px', objectFit: 'contain' }} />
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>{product.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{selectedWeight} • ₹{currentVariant.price}</div>
                </div>
              </div>

              <span style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--text-muted)' }}>+</span>

              {/* Companion Product */}
              {relatedProducts[0] && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-secondary)', padding: '12px 16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
                  <img src={relatedProducts[0].images[0]} alt="" style={{ width: '48px', height: '48px', objectFit: 'contain' }} />
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>{relatedProducts[0].name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{relatedProducts[0].variants[0]?.weight} • ₹{relatedProducts[0].variants[0]?.price}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Bundle Action */}
            {relatedProducts[0] && (
              <div style={{ background: 'var(--accent-gold-light)', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(226, 157, 24, 0.3)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-gold-dark)', textTransform: 'uppercase', marginBottom: '4px' }}>Bundle Special</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '8px' }}>
                  Total: ₹{Math.round((currentVariant.price + relatedProducts[0].variants[0].price) * 0.9)}{' '}
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                    ₹{currentVariant.price + relatedProducts[0].variants[0].price}
                  </span>
                </div>
                <button
                  onClick={() => {
                    addToCart(product, selectedWeight, 1);
                    addToCart(relatedProducts[0], relatedProducts[0].variants[0].weight, 1);
                    addToast('🎉 2-Chip Bundle added to cart with bundle savings!', 'success');
                  }}
                  className="btn btn-gold btn-sm"
                  style={{ width: '100%' }}
                >
                  Add Both to Cart (Save 10%)
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Recommendation */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="section-header" style={{ textAlign: 'left', marginBottom: '24px' }}>
              <h2 className="section-title">You Might Also Crave</h2>
            </div>
            <div className="grid-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
