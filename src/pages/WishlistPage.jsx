import React from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/common/ProductCard';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';

export default function WishlistPage() {
  const { wishlist, products, navigate } = useStore();

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="wishlist-page-wrapper" style={{ background: 'var(--bg-secondary)', minHeight: '80vh', padding: '40px 0 64px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
            <span>Home</span> / <strong style={{ color: 'var(--text-primary)' }}>My Wishlist</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Heart size={28} style={{ color: 'var(--accent-paprika)', fill: 'var(--accent-paprika)' }} />
            <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 900 }}>
              Saved Crunch Wishlist
            </h1>
            <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              ({wishlistedProducts.length} items)
            </span>
          </div>
        </div>

        {wishlistedProducts.length === 0 ? (
          <div
            style={{
              background: '#ffffff',
              borderRadius: 'var(--radius-xl)',
              padding: '64px 20px',
              textAlign: 'center',
              border: '1px solid var(--border-light)',
              maxWidth: '600px',
              margin: '0 auto'
            }}
          >
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--accent-paprika-light)', color: 'var(--accent-paprika)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <Heart size={36} />
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>Your Wishlist is Empty</h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.6 }}>
              Tap the heart icon on any chip bag to save it here for easy ordering anytime.
            </p>
            <button onClick={() => navigate('/shop')} className="btn btn-primary btn-lg">
              <span>EXPLORE ALL CHIPS</span>
              <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <div className="grid-4">
            {wishlistedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
