import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, Package, MapPin, Truck, ArrowRight, Printer, Share2 } from 'lucide-react';

export default function OrderSuccessPage({ orderId }) {
  const { orders, navigate, addToast } = useStore();

  const order = orders.find((o) => o.id === orderId) || orders[0];

  const handlePrint = () => {
    window.print();
  };

  if (!order) {
    return (
      <div style={{ padding: '64px 0', textAlign: 'center' }}>
        <h2>Order Not Found</h2>
        <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginTop: '16px' }}>
          Back to Store
        </button>
      </div>
    );
  }

  return (
    <div className="order-success-wrapper" style={{ background: 'var(--bg-secondary)', minHeight: '85vh', padding: '40px 0 64px' }}>
      <div className="container" style={{ maxWidth: '780px' }}>
        {/* Receipt Header Card */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-light)',
            padding: 'clamp(28px, 5vw, 48px)',
            boxShadow: 'var(--shadow-md)',
            textAlign: 'center',
            marginBottom: '24px'
          }}
        >
          <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'var(--accent-green-light)', color: 'var(--accent-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <CheckCircle2 size={42} />
          </div>

          <span className="badge badge-green" style={{ marginBottom: '12px' }}>Order Placed & Confirmed</span>
          <h1 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 900, marginBottom: '8px' }}>
            CRUNCH IS ON THE WAY!
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Thank you for ordering with CrispCraft. Your order ID is <strong style={{ color: 'var(--text-primary)' }}>{order.id}</strong>. A confirmation email and tracking link have been dispatched.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate(`/track-order?id=${order.id}`)}
              className="btn btn-primary btn-lg"
            >
              <Truck size={18} />
              <span>Track Live Delivery</span>
            </button>

            <button
              onClick={handlePrint}
              className="btn btn-secondary btn-lg"
            >
              <Printer size={18} />
              <span>Print Invoice</span>
            </button>
          </div>
        </div>

        {/* Order Details Breakdown Card */}
        <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-light)', padding: '32px', boxShadow: 'var(--shadow-xs)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '20px', borderBottom: '1px solid var(--border-light)', paddingBottom: '12px' }}>
            Order Receipt Summary
          </h2>

          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
            {order.items.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img src={item.image} alt="" style={{ width: '48px', height: '48px', objectFit: 'contain', background: '#fbf9f4', borderRadius: 'var(--radius-sm)', padding: '4px' }} />
                  <div>
                    <div style={{ fontWeight: 700 }}>{item.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Pack: {item.weight} • Qty: {item.quantity}</div>
                  </div>
                </div>
                <span style={{ fontWeight: 800 }}>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          {/* Shipping & Payment Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', borderTop: '1px solid var(--border-light)', paddingTop: '20px', marginBottom: '20px' }}>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>Shipping Address</div>
              <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>{order.customer?.name}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{order.customer?.address}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{order.customer?.city}, {order.customer?.state} - {order.customer?.pincode}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>Phone: {order.customer?.phone}</div>
            </div>

            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>Payment Info</div>
              <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>{order.paymentMethod}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--accent-green)', fontWeight: 600 }}>Status: {order.paymentStatus}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Est. Delivery: <strong>{order.estimatedDelivery || '3-4 Days'}</strong></div>
            </div>
          </div>

          {/* Price Totals */}
          <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Subtotal</span>
              <span>₹{order.subtotal}</span>
            </div>
            {order.discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-green)', fontWeight: 600 }}>
                <span>Discount Saved</span>
                <span>-₹{order.discount}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Shipping Fee</span>
              <span>{order.shippingFee === 0 ? 'FREE' : `₹${order.shippingFee}`}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 900, borderTop: '1px solid var(--border-light)', paddingTop: '10px', marginTop: '4px' }}>
              <span>Total Paid</span>
              <span>₹{order.total}</span>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '28px' }}>
          <button onClick={() => navigate('/shop')} className="btn btn-secondary">
            <span>Continue Snacking</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
