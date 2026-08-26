import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Search, Package, Truck, CheckCircle2, Clock, MapPin, AlertCircle, ArrowRight } from 'lucide-react';

export default function TrackOrderPage({ initialOrderId }) {
  const { orders, navigate } = useStore();
  const [searchId, setSearchId] = useState(() => {
    if (initialOrderId) return initialOrderId;
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      return urlParams.get('id') || orders[0]?.id || '';
    }
    return orders[0]?.id || '';
  });

  const matchedOrder = orders.find(
    (o) => o.id.toLowerCase() === searchId.trim().toLowerCase()
  ) || orders[0];

  const steps = [
    { name: 'Order Confirmed', desc: 'Recipe sent to kitchen' },
    { name: 'Kettle Cooking & Seasoning', desc: 'Batch fried in cold-pressed oil' },
    { name: 'Packed in Nitro Lock', desc: 'Flushed with nitrogen for fresh crunch' },
    { name: 'Shipped via Express', desc: 'Dispatched with flight logistics' },
    { name: 'Out for Delivery', desc: 'With local courier rider' },
    { name: 'Delivered', desc: 'Crunch enjoyed at your doorstep' }
  ];

  const getActiveStepIndex = (status) => {
    const s = (status || '').toLowerCase();
    if (s.includes('delivered')) return 5;
    if (s.includes('out for delivery')) return 4;
    if (s.includes('shipped')) return 3;
    if (s.includes('packed')) return 2;
    if (s.includes('processing')) return 1;
    return 0;
  };

  const activeIndex = getActiveStepIndex(matchedOrder?.status);

  return (
    <div className="track-order-wrapper" style={{ background: 'var(--bg-secondary)', minHeight: '85vh', padding: '40px 0 64px' }}>
      <div className="container" style={{ maxWidth: '820px' }}>
        {/* Header */}
        <div className="section-header">
          <span className="section-tag">Real-Time Logistics</span>
          <h1 className="section-title">Track Your Crunch Shipment</h1>
          <p className="section-subtitle">
            Monitor the journey of your freshly kettle-cooked chips from our kitchen to your door.
          </p>
        </div>

        {/* Search Order Bar */}
        <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '24px', border: '1px solid var(--border-light)', marginBottom: '32px', boxShadow: 'var(--shadow-xs)' }}>
          <form
            onSubmit={(e) => e.preventDefault()}
            style={{ display: 'flex', gap: '10px' }}
          >
            <div style={{ position: 'relative', flex: 1 }}>
              <input
                type="text"
                placeholder="Enter Order ID (e.g. ORD-89421)"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '40px' }}
              />
              <Search size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
            </div>
          </form>
        </div>

        {matchedOrder ? (
          <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-light)', padding: '36px', boxShadow: 'var(--shadow-sm)' }}>
            {/* Status Header */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', borderBottom: '1px solid var(--border-light)', paddingBottom: '20px', marginBottom: '32px' }}>
              <div>
                <span className="badge badge-gold" style={{ marginBottom: '6px' }}>Status: {matchedOrder.status}</span>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 900 }}>Order ID: {matchedOrder.id}</h2>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Placed on {new Date(matchedOrder.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Estimated Delivery</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-green)' }}>
                  {matchedOrder.estimatedDelivery || 'In 2-3 Days'}
                </div>
              </div>
            </div>

            {/* Stepper Timeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '36px' }}>
              {steps.map((step, idx) => {
                const isDone = idx <= activeIndex;
                const isCurrent = idx === activeIndex;

                return (
                  <div key={idx} style={{ display: 'flex', gap: '18px', alignItems: 'flex-start', position: 'relative' }}>
                    {/* Stepper icon/circle */}
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: isDone ? 'var(--accent-green)' : '#edeae2',
                        color: isDone ? '#fff' : '#9c9589',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        fontWeight: 800,
                        fontSize: '0.9rem',
                        boxShadow: isCurrent ? '0 0 0 4px rgba(46, 125, 50, 0.2)' : 'none',
                        zIndex: 2
                      }}
                    >
                      {isDone ? <CheckCircle2 size={20} /> : idx + 1}
                    </div>

                    <div style={{ flex: 1, paddingTop: '4px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h4 style={{ fontSize: '1rem', fontWeight: isCurrent ? 800 : 600, color: isDone ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                          {step.name} {isCurrent && <span style={{ fontSize: '0.75rem', color: 'var(--accent-gold-dark)', fontWeight: 700 }}>(Current Stage)</span>}
                        </h4>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {isDone ? 'Completed' : 'Upcoming'}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Items inside this order */}
            <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px' }}>Items in this Shipment</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {matchedOrder.items?.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-secondary)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src={item.image} alt="" style={{ width: '40px', height: '40px', objectFit: 'contain', background: '#fff', borderRadius: 'var(--radius-xs)', padding: '2px' }} />
                      <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>{item.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.weight} • Qty: {item.quantity}</div>
                      </div>
                    </div>
                    <span style={{ fontWeight: 800 }}>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ background: '#fff', padding: '48px', borderRadius: 'var(--radius-xl)', textAlign: 'center' }}>
            <AlertCircle size={36} style={{ color: 'var(--accent-paprika)', margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>No Order Found with ID "{searchId}"</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '6px' }}>Please double check the ID from your confirmation email.</p>
          </div>
        )}
      </div>
    </div>
  );
}
