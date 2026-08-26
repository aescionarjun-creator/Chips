import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import RatingStars from '../components/common/RatingStars';
import Badge from '../components/common/Badge';
import { Star, MessageSquare, ThumbsUp, Check, Filter } from 'lucide-react';

export default function ReviewsPage() {
  const { reviews, addReview, addToast } = useStore();
  const [ratingFilter, setRatingFilter] = useState('All');
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Form State
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [rating, setRating] = useState(5);
  const [productName, setProductName] = useState('Artisanal Himalayan Pink Salt Potato Chips');
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');

  const approvedReviews = reviews.filter((r) => r.status === 'Approved');

  const filteredReviews = ratingFilter === 'All'
    ? approvedReviews
    : approvedReviews.filter((r) => r.rating === Number(ratingFilter));

  const averageRating = (
    approvedReviews.reduce((sum, r) => sum + r.rating, 0) / (approvedReviews.length || 1)
  ).toFixed(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!author || !comment) {
      addToast('Please enter your name and comment', 'error');
      return;
    }
    addReview({
      author,
      location: location || 'India',
      rating: Number(rating),
      productName,
      title: title || 'Amazing Crunch!',
      comment
    });
    setAuthor('');
    setLocation('');
    setTitle('');
    setComment('');
    setShowSubmitModal(false);
  };

  return (
    <div className="reviews-page-wrapper" style={{ background: 'var(--bg-secondary)', minHeight: '80vh', padding: '40px 0 64px' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="section-tag">Customer Experiences</span>
          <h1 className="section-title">The Proof Is In The Crunch</h1>
          <p className="section-subtitle">
            Authentic, unedited reviews from snackers across India.
          </p>
        </div>

        {/* Rating Breakdown Card */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-light)',
            padding: '36px',
            boxShadow: 'var(--shadow-xs)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '32px',
            alignItems: 'center',
            marginBottom: '40px'
          }}
        >
          <div style={{ textAlign: 'center', borderRight: '1px solid var(--border-light)', paddingRight: '20px' }}>
            <div style={{ fontSize: '3.5rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: 'var(--accent-dark)' }}>
              {averageRating}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '6px 0' }}>
              <RatingStars rating={Number(averageRating)} count={null} size={20} />
            </div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Based on {approvedReviews.length} customer reviews
            </div>
          </div>

          {/* Star Distribution */}
          <div>
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = approvedReviews.filter((r) => r.rating === stars).length;
              const percentage = Math.round((count / (approvedReviews.length || 1)) * 100);
              return (
                <div key={stars} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.82rem', marginBottom: '6px' }}>
                  <span style={{ minWidth: '46px', fontWeight: 600 }}>{stars} Star</span>
                  <div style={{ flex: 1, height: '8px', background: '#ede8dc', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${percentage}%`, background: 'var(--accent-gold)' }} />
                  </div>
                  <span style={{ minWidth: '32px', color: 'var(--text-muted)' }}>{percentage}%</span>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button onClick={() => setShowSubmitModal(true)} className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              <MessageSquare size={18} />
              <span>Write a Crunch Review</span>
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px', alignItems: 'center' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Filter by stars:</span>
          {['All', '5', '4', '3'].map((f) => (
            <button
              key={f}
              onClick={() => setRatingFilter(f)}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                border: ratingFilter === f ? '1px solid var(--accent-dark)' : '1px solid var(--border-medium)',
                background: ratingFilter === f ? 'var(--accent-dark)' : '#fff',
                color: ratingFilter === f ? '#fff' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.82rem'
              }}
            >
              {f === 'All' ? 'All Reviews' : `${f} Stars`}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              style={{
                background: '#ffffff',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: 'var(--shadow-xs)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <RatingStars rating={rev.rating} count={null} />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{rev.date}</span>
              </div>

              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-gold-dark)', textTransform: 'uppercase', marginBottom: '4px' }}>
                {rev.productName}
              </div>

              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px' }}>
                "{rev.title}"
              </h3>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px', flex: 1 }}>
                {rev.comment}
              </p>

              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>{rev.author}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rev.location}</div>
                </div>
                {rev.verified && <Badge variant="green">Verified Buyer</Badge>}
              </div>
            </div>
          ))}
        </div>

        {/* Submit Review Modal */}
        {showSubmitModal && (
          <div className="modal-overlay" onClick={() => setShowSubmitModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '520px', padding: '32px' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '6px' }}>Submit Your Review</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                Help fellow chip lovers choose their favorite crunch flavor.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Product Name</label>
                  <select
                    className="form-select"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                  >
                    <option value="Artisanal Himalayan Pink Salt Potato Chips">Artisanal Himalayan Pink Salt Potato Chips</option>
                    <option value="Smoked African Peri-Peri Kettle Chips">Smoked African Peri-Peri Kettle Chips</option>
                    <option value="Traditional Kerala Salted Banana Chips">Traditional Kerala Salted Banana Chips</option>
                    <option value="Italian White Truffle & Sea Salt Gourmet Crisps">Italian White Truffle & Sea Salt Gourmet Crisps</option>
                    <option value="Artisan Gourmet Tasting Box (Pack of 5)">Artisan Gourmet Tasting Box (Pack of 5)</option>
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input
                      type="text"
                      required
                      className="form-input"
                      placeholder="Aditya V."
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">City / Location</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Bengaluru"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Star Rating</label>
                  <select
                    className="form-select"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                  >
                    <option value={5}>★★★★★ - 5 Stars (Unbeatable Crunch)</option>
                    <option value={4}>★★★★☆ - 4 Stars (Very Good)</option>
                    <option value={3}>★★★☆☆ - 3 Stars (Average)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Review Title</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Crispiness exceeded my expectations!"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Your Review</label>
                  <textarea
                    rows={3}
                    required
                    className="form-textarea"
                    placeholder="Tell us about the texture, spice, seasoning..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                  <button type="button" onClick={() => setShowSubmitModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                    Submit Review
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
