import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Trash2, Plus, Minus, Tag, ArrowRight, Truck, ShieldCheck, ArrowLeft } from 'lucide-react';

export default function CartPage() {
  const {
    cart,
    cartSubtotal,
    shippingFee,
    shippingThreshold,
    discountAmount,
    cartFinalTotal,
    appliedCoupon,
    updateCartQuantity,
    removeFromCart,
    applyCouponCode,
    removeCoupon,
    navigate
  } = useStore();

  const [couponInput, setCouponInput] = useState('');

  const freeShippingLeft = Math.max(0, shippingThreshold - cartSubtotal);
  const freeShippingProgress = Math.min(100, Math.round((cartSubtotal / shippingThreshold) * 100));

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCouponCode(couponInput);
    if (res.success) setCouponInput('');
  };

  return (
    <div className="cart-page-wrapper" style={{ background: 'var(--bg-secondary)', minHeight: '80vh', padding: '40px 0 64px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span> / <strong style={{ color: 'var(--text-primary)' }}>Shopping Cart</strong>
        </div>

        <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 900, marginBottom: '28px' }}>
          Your Bag ({cart.length} items)
        </h1>

        {cart.length === 0 ? (
          <div
            style={{
              background: '#ffffff',
              borderRadius: 'var(--radius-xl)',
              padding: '64px 20px',
              textAlign: 'center',
              border: '1px solid var(--border-light)',
              maxWidth: '560px',
              margin: '0 auto'
            }}
          >
            <span style={{ fontSize: '4rem', display: 'block', marginBottom: '16px' }}>🥔</span>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>Your Cart is Empty</h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Add a bag of our small-batch Himalayan salt or spicy Peri-Peri chips to get started!
            </p>
            <button onClick={() => navigate('/shop')} className="btn btn-primary btn-lg">
              <span>EXPLORE ALL CHIPS</span>
              <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '32px' }}>
            {/* Left Items Column */}
            <div style={{ gridColumn: 'span 12' }} className="cart-items-column">
              {/* Free Delivery Bar */}
              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '18px 24px', border: '1px solid var(--border-light)', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 600, marginBottom: '10px' }}>
                  <Truck size={18} style={{ color: 'var(--accent-gold-dark)' }} />
                  {freeShippingLeft === 0 ? (
                    <span style={{ color: 'var(--accent-green)' }}>🎉 You qualified for <strong>FREE Express Delivery!</strong></span>
                  ) : (
                    <span>Add <strong>₹{freeShippingLeft}</strong> more to unlock <strong>FREE Express Delivery</strong></span>
                  )}
                </div>
                <div style={{ height: '8px', width: '100%', background: '#ede8dc', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${freeShippingProgress}%`,
                      background: freeShippingLeft === 0 ? 'var(--accent-green)' : 'var(--accent-gold)',
                      transition: 'width 300ms ease'
                    }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
                {cart.map((item, idx) => (
                  <div
                    key={item.cartItemId}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '80px 1fr auto',
                      gap: '20px',
                      padding: '20px 24px',
                      alignItems: 'center',
                      borderBottom: idx < cart.length - 1 ? '1px solid var(--border-light)' : 'none'
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '80px',
                        height: '80px',
                        objectFit: 'contain',
                        background: '#fbf9f4',
                        borderRadius: 'var(--radius-md)',
                        padding: '6px'
                      }}
                    />

                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-gold-dark)', textTransform: 'uppercase' }}>
                        {item.category}
                      </div>
                      <h3
                        onClick={() => navigate(`/product/${item.productId}`)}
                        style={{ fontSize: '1.05rem', fontWeight: 700, cursor: 'pointer', marginBottom: '4px' }}
                      >
                        {item.name}
                      </h3>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        Net Weight: <strong style={{ color: 'var(--text-primary)' }}>{item.weight}</strong> • ₹{item.price} each
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                      {/* Quantity counter */}
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-full)', background: '#fff' }}>
                        <button
                          onClick={() => updateCartQuantity(item.cartItemId, item.quantity - 1)}
                          style={{ padding: '6px 12px' }}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{ fontSize: '0.95rem', fontWeight: 800, minWidth: '22px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.cartItemId, item.quantity + 1)}
                          style={{ padding: '6px 12px' }}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Total */}
                      <span style={{ fontSize: '1.15rem', fontWeight: 800, fontFamily: 'var(--font-heading)', minWidth: '70px', textAlign: 'right' }}>
                        ₹{item.price * item.quantity}
                      </span>

                      {/* Delete */}
                      <button
                        onClick={() => removeFromCart(item.cartItemId)}
                        style={{ color: '#9ca3af', padding: '6px' }}
                        aria-label="Remove item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '20px' }}>
                <button
                  onClick={() => navigate('/shop')}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent-gold-dark)' }}
                >
                  <ArrowLeft size={16} />
                  <span>Continue Shopping</span>
                </button>
              </div>
            </div>

            {/* Right Summary Column */}
            <div style={{ gridColumn: 'span 12' }} className="cart-summary-column">
              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-xs)', position: 'sticky', top: '90px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '18px' }}>Order Summary</h3>

                {/* Coupon Box */}
                <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                  <div style={{ position: 'relative', flex: 1 }}>
                    <input
                      type="text"
                      placeholder="Promo Code"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="form-input"
                      style={{ paddingLeft: '32px', fontSize: '0.85rem', textTransform: 'uppercase' }}
                    />
                    <Tag size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                  </div>
                  <button type="submit" className="btn btn-secondary btn-sm">
                    Apply
                  </button>
                </form>

                {appliedCoupon && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--accent-green-light)', padding: '8px 12px', borderRadius: 'var(--radius-sm)', marginBottom: '16px', fontSize: '0.85rem', color: 'var(--accent-green)' }}>
                    <span>Coupon <strong>{appliedCoupon.code}</strong> Applied</span>
                    <button onClick={removeCoupon} style={{ fontWeight: 700, color: 'var(--accent-paprika)' }}>Remove</button>
                  </div>
                )}

                {/* Cost Breakdown */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.92rem', marginBottom: '18px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Items Subtotal</span>
                    <span>₹{cartSubtotal}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-green)', fontWeight: 600 }}>
                      <span>Discount Saved</span>
                      <span>-₹{discountAmount}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Express Shipping</span>
                    <span>{shippingFee === 0 ? <strong style={{ color: 'var(--accent-green)' }}>FREE</strong> : `₹${shippingFee}`}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 900, color: 'var(--text-primary)', borderTop: '1px solid var(--border-light)', paddingTop: '12px', marginTop: '6px' }}>
                    <span>Total Amount</span>
                    <span>₹{cartFinalTotal}</span>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/checkout')}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%', borderRadius: 'var(--radius-md)' }}
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (min-width: 960px) {
          .cart-items-column { grid-column: span 8 !important; }
          .cart-summary-column { grid-column: span 4 !important; }
        }
      `}</style>
    </div>
  );
}
