import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  Lock,
  Truck,
  CreditCard,
  QrCode,
  Building,
  Banknote,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  Package
} from 'lucide-react';

export default function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    shippingFee,
    discountAmount,
    cartFinalTotal,
    appliedCoupon,
    createOrder,
    navigate,
    addToast
  } = useStore();

  const { currentUser } = useAuth();

  // Form State
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '+91 98765 43210');
  const [address, setAddress] = useState(currentUser?.addresses?.[0]?.street || 'Flat 402, Green Palms, 12th Main');
  const [city, setCity] = useState(currentUser?.addresses?.[0]?.city || 'Bengaluru');
  const [state, setState] = useState(currentUser?.addresses?.[0]?.state || 'Karnataka');
  const [pincode, setPincode] = useState(currentUser?.addresses?.[0]?.pincode || '560038');

  const [deliveryMethod, setDeliveryMethod] = useState('standard'); // 'standard' | 'express'
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'card' | 'netbanking' | 'cod'
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Card Inputs
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExpiry, setCardExpiry] = useState('11/28');
  const [cardCvv, setCardCvv] = useState('482');

  const finalDeliveryCost = deliveryMethod === 'express' ? Math.max(29, shippingFee) : shippingFee;
  const orderFinalTotal = Math.max(0, cartSubtotal - discountAmount + finalDeliveryCost);

  if (cart.length === 0) {
    return (
      <div style={{ background: 'var(--bg-secondary)', minHeight: '80vh', padding: '64px 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '500px' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '12px' }}>Your Bag is Empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Please add some chips to your cart before proceeding to checkout.</p>
          <button onClick={() => navigate('/shop')} className="btn btn-primary">
            Browse All Chips
          </button>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!name || !email || !address || !city || !pincode) {
      addToast('Please complete all shipping address fields', 'error');
      return;
    }

    const pin = pincode.trim();
    if (pin.length !== 6 || isNaN(pin)) {
      addToast('Please enter a valid 6-digit PIN code', 'error');
      return;
    }

    const firstDigit = parseInt(pin.charAt(0), 10);
    if (firstDigit < 1 || firstDigit > 8) {
      addToast('Delivery is currently not serviceable to this PIN code', 'error');
      return;
    }

    setIsPlacingOrder(true);

    setTimeout(() => {
      const order = createOrder({
        customer: {
          name,
          email,
          phone,
          address,
          city,
          state,
          pincode
        },
        items: cart.map((i) => ({
          id: i.productId,
          name: i.name,
          weight: i.weight,
          price: i.price,
          quantity: i.quantity,
          image: i.image
        })),
        subtotal: cartSubtotal,
        discount: discountAmount,
        shippingFee: finalDeliveryCost,
        total: orderFinalTotal,
        couponCode: appliedCoupon?.code || null,
        paymentMethod:
          paymentMethod === 'upi'
            ? 'UPI (GPay / PhonePe)'
            : paymentMethod === 'card'
            ? 'Credit / Debit Card'
            : paymentMethod === 'netbanking'
            ? 'Net Banking'
            : 'Cash on Delivery (COD)',
        paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Paid',
        estimatedDelivery: '3-4 Business Days'
      });

      // Fire celebratory confetti!
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {}

      setIsPlacingOrder(false);
      navigate(`/order-success/${order.id}`);
    }, 900);
  };

  return (
    <div className="checkout-page-wrapper" style={{ background: '#fbfaf6', minHeight: '90vh', padding: '36px 0 64px' }}>
      <div className="container">
        {/* Checkout Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', borderBottom: '1px solid var(--border-light)', paddingBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '1.6rem' }}>🥔</span>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 900 }}>CrispCraft Checkout</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--accent-green)', fontWeight: 700 }}>
            <ShieldCheck size={18} />
            <span>256-Bit SSL Encrypted & Secure</span>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '36px' }}>
            {/* Left Steps Column */}
            <div style={{ gridColumn: 'span 12' }} className="checkout-steps-column">
              {/* Step 1: Customer Contact */}
              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '28px', border: '1px solid var(--border-light)', marginBottom: '24px', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--accent-dark)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 800 }}>
                    1
                  </div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Customer Contact</h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      required
                      className="form-input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address (for invoice & tracking) *</label>
                    <input
                      type="email"
                      required
                      className="form-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      className="form-input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Shipping Address */}
              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '28px', border: '1px solid var(--border-light)', marginBottom: '24px', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--accent-dark)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 800 }}>
                    2
                  </div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Delivery Address</h2>
                </div>

                <div className="form-group">
                  <label className="form-label">House / Flat / Street Address *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="e.g. Flat 402, Green Palms, 12th Main Road"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">City *</label>
                    <input
                      type="text"
                      required
                      className="form-input"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">State *</label>
                    <input
                      type="text"
                      required
                      className="form-input"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">PIN Code *</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      className="form-input"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Step 3: Delivery Method */}
              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '28px', border: '1px solid var(--border-light)', marginBottom: '24px', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--accent-dark)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 800 }}>
                    3
                  </div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Delivery Speed</h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                  <label
                    style={{
                      border: deliveryMethod === 'standard' ? '2px solid var(--accent-gold)' : '1px solid var(--border-medium)',
                      background: deliveryMethod === 'standard' ? 'var(--accent-gold-light)' : '#ffffff',
                      borderRadius: 'var(--radius-md)',
                      padding: '16px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px'
                    }}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'standard'}
                      onChange={() => setDeliveryMethod('standard')}
                      style={{ marginTop: '3px', accentColor: 'var(--accent-gold-dark)' }}
                    />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Standard Fresh Shipping</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Delivered in 3–4 business days</div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-green)', marginTop: '4px' }}>
                        {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                      </div>
                    </div>
                  </label>

                  <label
                    style={{
                      border: deliveryMethod === 'express' ? '2px solid var(--accent-gold)' : '1px solid var(--border-medium)',
                      background: deliveryMethod === 'express' ? 'var(--accent-gold-light)' : '#ffffff',
                      borderRadius: 'var(--radius-md)',
                      padding: '16px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px'
                    }}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'express'}
                      onChange={() => setDeliveryMethod('express')}
                      style={{ marginTop: '3px', accentColor: 'var(--accent-gold-dark)' }}
                    />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>⚡ Priority Express Flight</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Delivered in 24–48 hours</div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, marginTop: '4px' }}>
                        ₹{Math.max(29, shippingFee)}
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Step 4: Payment Architecture */}
              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '28px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--accent-dark)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 800 }}>
                    4
                  </div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Payment Method</h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '12px', marginBottom: '24px' }}>
                  {[
                    { id: 'upi', label: 'UPI / QR', icon: QrCode },
                    { id: 'card', label: 'Cards', icon: CreditCard },
                    { id: 'netbanking', label: 'Net Banking', icon: Building },
                    { id: 'cod', label: 'Cash on Delivery', icon: Banknote }
                  ].map((p) => {
                    const Icon = p.icon;
                    const isSelected = paymentMethod === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPaymentMethod(p.id)}
                        style={{
                          padding: '14px 10px',
                          borderRadius: 'var(--radius-md)',
                          border: isSelected ? '2px solid var(--accent-dark)' : '1px solid var(--border-medium)',
                          background: isSelected ? 'var(--accent-dark)' : '#fff',
                          color: isSelected ? '#fff' : 'var(--text-primary)',
                          fontWeight: 700,
                          fontSize: '0.85rem',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        <Icon size={22} />
                        <span>{p.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* UPI Content */}
                {paymentMethod === 'upi' && (
                  <div style={{ background: 'var(--bg-secondary)', padding: '20px', borderRadius: 'var(--radius-lg)', textAlign: 'center', border: '1px solid var(--border-light)' }}>
                    <div style={{ width: '130px', height: '130px', margin: '0 auto 12px', background: '#fff', padding: '10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: '4.5rem' }}>📱</span>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Scan with GPay, PhonePe, Paytm or BHIM</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      UPI ID: <strong>crispcraft@upi</strong>
                    </div>
                  </div>
                )}

                {/* Card Content */}
                {paymentMethod === 'card' && (
                  <div style={{ background: 'var(--bg-secondary)', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                    <div className="form-group">
                      <label className="form-label">Card Number</label>
                      <input
                        type="text"
                        className="form-input"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <div className="form-group">
                        <label className="form-label">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          className="form-input"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">CVV</label>
                        <input
                          type="password"
                          maxLength={4}
                          className="form-input"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* COD Content */}
                {paymentMethod === 'cod' && (
                  <div style={{ background: '#fef7e7', padding: '16px 20px', borderRadius: 'var(--radius-md)', border: '1px solid #fde3a7', fontSize: '0.88rem', color: '#945b05' }}>
                    💵 Pay in cash or via UPI to the delivery executive when your crunch box arrives at your doorstep.
                  </div>
                )}
              </div>
            </div>

            {/* Right Summary Column */}
            <div style={{ gridColumn: 'span 12' }} className="checkout-summary-column">
              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '28px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-md)', position: 'sticky', top: '90px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '18px' }}>Review Crunch Bag</h3>

                {/* Item Mini Thumbnails */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '240px', overflowY: 'auto', marginBottom: '20px', paddingRight: '4px' }}>
                  {cart.map((item) => (
                    <div key={item.cartItemId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.88rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={item.image} alt="" style={{ width: '40px', height: '40px', objectFit: 'contain', background: '#fbf9f4', borderRadius: 'var(--radius-xs)', padding: '2px' }} />
                        <div>
                          <div style={{ fontWeight: 700, maxWidth: '170px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.weight} × {item.quantity}</div>
                        </div>
                      </div>
                      <span style={{ fontWeight: 800 }}>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* Cost Breakdown */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', borderTop: '1px solid var(--border-light)', paddingTop: '16px', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Subtotal</span>
                    <span>₹{cartSubtotal}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-green)', fontWeight: 600 }}>
                      <span>Coupon Discount</span>
                      <span>-₹{discountAmount}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Delivery Charges</span>
                    <span>{finalDeliveryCost === 0 ? <strong style={{ color: 'var(--accent-green)' }}>FREE</strong> : `₹${finalDeliveryCost}`}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.35rem', fontWeight: 900, color: 'var(--text-primary)', borderTop: '1px solid var(--border-light)', paddingTop: '14px', marginTop: '6px' }}>
                    <span>Total Amount</span>
                    <span>₹{orderFinalTotal}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isPlacingOrder}
                  className="btn btn-gold btn-lg"
                  style={{ width: '100%', padding: '16px', borderRadius: 'var(--radius-md)' }}
                >
                  {isPlacingOrder ? (
                    <span>Securing Fresh Order...</span>
                  ) : (
                    <>
                      <Lock size={18} />
                      <span>Place Order • ₹{orderFinalTotal}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      <style>{`
        @media (min-width: 960px) {
          .checkout-steps-column { grid-column: span 8 !important; }
          .checkout-summary-column { grid-column: span 4 !important; }
        }
      `}</style>
    </div>
  );
}
