import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/common/ProductCard';
import { Tag, Copy, Check, Clock, Sparkles, Gift, Percent, Zap, ArrowRight } from 'lucide-react';

export default function OffersPage() {
  const { coupons, products, addToast, navigate } = useStore();
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopyCode = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCode(code);
      addToast(`Coupon code "${code}" copied to clipboard! 📋`, 'success');
      setTimeout(() => setCopiedCode(null), 3000);
    }
  };

  const comboProducts = products.filter((p) => p.category === 'Combo Packs');

  return (
    <div className="offers-page-wrapper" style={{ background: 'var(--bg-secondary)', minHeight: '80vh', padding: '40px 0 64px' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="section-tag" style={{ background: 'var(--accent-paprika-light)', color: 'var(--accent-paprika)', borderColor: 'rgba(220, 78, 40, 0.3)' }}>
            <Zap size={14} />
            <span>Crunch Deals & Promos</span>
          </span>
          <h1 className="section-title">Special Offers & Savings</h1>
          <p className="section-subtitle">
            Stack promo codes, grab curated combo bundles, and enjoy free express delivery on every box.
          </p>
        </div>

        {/* 1. Active Coupon Cards */}
        <div style={{ marginBottom: '56px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Tag size={20} style={{ color: 'var(--accent-gold-dark)' }} />
            <span>Active Discount Codes</span>
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {coupons.map((coupon) => (
              <div
                key={coupon.id}
                style={{
                  background: '#ffffff',
                  borderRadius: 'var(--radius-lg)',
                  border: '2px dashed var(--border-medium)',
                  padding: '24px',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: 'var(--shadow-xs)',
                  transition: 'all var(--transition-normal)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      fontSize: '1.25rem',
                      fontWeight: 900,
                      background: 'var(--accent-gold-light)',
                      color: 'var(--accent-gold-dark)',
                      padding: '6px 14px',
                      borderRadius: 'var(--radius-sm)',
                      letterSpacing: '0.08em'
                    }}
                  >
                    {coupon.code}
                  </span>

                  <button
                    onClick={() => handleCopyCode(coupon.code)}
                    className="btn btn-secondary btn-sm"
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                  >
                    {copiedCode === coupon.code ? (
                      <>
                        <Check size={14} style={{ color: 'var(--accent-green)' }} />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px' }}>
                  {coupon.description}
                </h3>

                <div style={{ marginTop: 'auto', paddingTop: '14px', borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <span>Min order: ₹{coupon.minOrderAmount}</span>
                  <span>Expires: {coupon.expiresAt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Featured Combo Packs */}
        {comboProducts.length > 0 && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Gift size={20} style={{ color: 'var(--accent-gold-dark)' }} />
                <span>Value Tasting Boxes & Mega Bundles</span>
              </h2>
            </div>

            <div className="grid-3">
              {comboProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
