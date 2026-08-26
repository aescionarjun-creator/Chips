import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import RatingStars from '../components/common/RatingStars';
import Badge from '../components/common/Badge';
import {
  User,
  Package,
  MapPin,
  Tag,
  Bell,
  LogOut,
  Plus,
  Trash2,
  Truck,
  RotateCcw,
  CheckCircle2,
  Shield,
  ArrowRight
} from 'lucide-react';

export default function CustomerAccountPage() {
  const { currentUser, logout, updateProfile, addAddress, removeAddress } = useAuth();
  const { orders, coupons, addToCart, navigate, addToast } = useStore();

  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'profile' | 'addresses' | 'coupons' | 'notifications'

  // Profile Edit
  const [profileName, setProfileName] = useState(currentUser?.name || '');
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || '');

  // Address Add Form
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newPincode, setNewPincode] = useState('');

  if (!currentUser) {
    return (
      <div style={{ background: 'var(--bg-secondary)', minHeight: '80vh', padding: '64px 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '480px' }}>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>🥔</span>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '8px' }}>Sign in to View Your Account</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Access your active shipments, saved addresses, and loyalty rewards.
          </p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Return to Store
          </button>
        </div>
      </div>
    );
  }

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    updateProfile({ name: profileName, phone: profilePhone });
    addToast('Profile updated successfully!', 'success');
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newStreet || !newCity || !newPincode) {
      addToast('Please fill all address fields', 'error');
      return;
    }
    addAddress({
      street: newStreet,
      city: newCity,
      state: newState || 'Karnataka',
      pincode: newPincode
    });
    setNewStreet('');
    setNewCity('');
    setNewState('');
    setNewPincode('');
    setShowAddressForm(false);
    addToast('New address saved to your address book!', 'success');
  };

  const handleReorder = (order) => {
    order.items.forEach((item) => {
      // Find full product object or add item directly
      addToCart(
        {
          id: item.id,
          name: item.name,
          images: [item.image],
          category: 'Snacks',
          variants: [{ weight: item.weight, price: item.price }]
        },
        item.weight,
        item.quantity
      );
    });
    addToast('All items added to your cart!', 'success');
    navigate('/cart');
  };

  return (
    <div className="account-page-wrapper" style={{ background: 'var(--bg-secondary)', minHeight: '85vh', padding: '40px 0 64px' }}>
      <div className="container">
        {/* Account Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px', background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '24px 32px', border: '1px solid var(--border-light)', marginBottom: '32px', boxShadow: 'var(--shadow-xs)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <img
              src={currentUser.avatar}
              alt=""
              style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent-gold)' }}
            />
            <div>
              <h1 style={{ fontSize: '1.4rem', fontWeight: 900 }}>{currentUser.name}</h1>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{currentUser.email} • Member since 2024</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            {currentUser.role === 'admin' && (
              <button
                onClick={() => navigate('/admin')}
                className="btn btn-secondary btn-sm"
                style={{ color: 'var(--accent-paprika)', borderColor: 'rgba(220, 78, 40, 0.3)' }}
              >
                <Shield size={16} />
                <span>Admin Suite</span>
              </button>
            )}
            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="btn btn-outline btn-sm"
            >
              <LogOut size={16} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* 2-Column Account Body */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '28px' }}>
          {/* Navigation Sidebar */}
          <aside style={{ gridColumn: 'span 12' }} className="account-sidebar">
            <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '16px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {[
                { key: 'orders', label: 'My Orders', icon: Package, count: orders.length },
                { key: 'rewards', label: 'Crunch Club Rewards', icon: Sparkles, badge: '350 pts' },
                { key: 'addresses', label: 'Saved Addresses', icon: MapPin, count: currentUser.addresses?.length || 0 },
                { key: 'coupons', label: 'My Saved Coupons', icon: Tag, count: coupons.length },
                { key: 'profile', label: 'Profile Settings', icon: User },
                { key: 'notifications', label: 'Notifications', icon: Bell, count: 2 }
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => setActiveTab(item.key)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-md)',
                      background: isActive ? 'var(--accent-dark)' : 'transparent',
                      color: isActive ? '#ffffff' : 'var(--text-primary)',
                      fontWeight: isActive ? 700 : 600,
                      fontSize: '0.9rem',
                      textAlign: 'left',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </div>
                    {item.count !== undefined && (
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          background: isActive ? 'rgba(255,255,255,0.2)' : 'var(--bg-secondary)',
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-full)'
                        }}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main Account Tab Panels */}
          <main style={{ gridColumn: 'span 12' }} className="account-main-panel">
            {/* 1. Orders Tab */}
            {activeTab === 'orders' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Order History</h2>

                {orders.length === 0 ? (
                  <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', padding: '48px', textAlign: 'center', border: '1px solid var(--border-light)' }}>
                    <p style={{ color: 'var(--text-muted)' }}>You have not placed any orders yet.</p>
                  </div>
                ) : (
                  orders.map((ord) => (
                    <div
                      key={ord.id}
                      style={{
                        background: '#ffffff',
                        borderRadius: 'var(--radius-xl)',
                        border: '1px solid var(--border-light)',
                        padding: '24px',
                        boxShadow: 'var(--shadow-xs)'
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--border-light)', paddingBottom: '16px', marginBottom: '16px' }}>
                        <div>
                          <div style={{ fontSize: '1.05rem', fontWeight: 800 }}>Order {ord.id}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            Placed on {new Date(ord.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span className={`badge ${ord.status === 'Delivered' ? 'badge-green' : 'badge-gold'}`}>
                            {ord.status}
                          </span>
                          <span style={{ fontSize: '1.15rem', fontWeight: 900, fontFamily: 'var(--font-heading)' }}>
                            ₹{ord.total}
                          </span>
                        </div>
                      </div>

                      {/* Item list */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                        {ord.items?.map((item, idx) => (
                          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.88rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <img src={item.image} alt="" style={{ width: '42px', height: '42px', objectFit: 'contain', background: '#fbf9f4', borderRadius: 'var(--radius-xs)', padding: '2px' }} />
                              <div>
                                <div style={{ fontWeight: 700 }}>{item.name}</div>
                                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.weight} × {item.quantity}</div>
                              </div>
                            </div>
                            <span style={{ fontWeight: 800 }}>₹{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                        <button
                          onClick={() => navigate(`/track-order?id=${ord.id}`)}
                          className="btn btn-secondary btn-sm"
                        >
                          <Truck size={15} />
                          <span>Track Delivery</span>
                        </button>

                        <button
                          onClick={() => handleReorder(ord)}
                          className="btn btn-primary btn-sm"
                        >
                          <RotateCcw size={15} />
                          <span>Order Again</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Rewards Tab */}
            {activeTab === 'rewards' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ background: 'linear-gradient(135deg, #1c1b18 0%, #2e2b26 100%)', color: '#fff', padding: '32px', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-md)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                    <div>
                      <span className="badge badge-gold" style={{ marginBottom: '8px' }}>Tier: Gold Cruncher</span>
                      <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff' }}>Crunch Points Balance</h2>
                      <div style={{ fontSize: '0.88rem', color: '#ded9cd', marginTop: '4px' }}>Earn 10 points for every ₹100 spent on artisanal chips.</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '3rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: 'var(--accent-gold)', lineHeight: 1 }}>350</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--accent-green)', fontWeight: 700 }}>Worth ₹175 in discounts</div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                  <div style={{ background: '#ffffff', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                    <h4 style={{ fontWeight: 800, marginBottom: '6px' }}>1.5x Points Booster</h4>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Gold tier status gives you 15 points per ₹100 spent on weekend orders.</p>
                  </div>
                  <div style={{ background: '#ffffff', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                    <h4 style={{ fontWeight: 800, marginBottom: '6px' }}>Free Birthday Pouch</h4>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Complimentary 100g Himalayan Pink Salt pouch on your birthday month.</p>
                  </div>
                  <div style={{ background: '#ffffff', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                    <h4 style={{ fontWeight: 800, marginBottom: '6px' }}>Secret Batch Access</h4>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>24-hour advance booking for limited single-origin seasonal crop drops.</p>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'addresses' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Saved Delivery Addresses</h2>
                  <button onClick={() => setShowAddressForm(!showAddressForm)} className="btn btn-primary btn-sm">
                    <Plus size={16} />
                    <span>Add New Address</span>
                  </button>
                </div>

                {showAddressForm && (
                  <form onSubmit={handleAddAddress} style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-light)', marginBottom: '24px' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '14px' }}>New Address Details</h4>
                    <div className="form-group">
                      <label className="form-label">Street Address / Flat No.</label>
                      <input
                        type="text"
                        required
                        className="form-input"
                        placeholder="Flat 101, Sunshine Heights"
                        value={newStreet}
                        onChange={(e) => setNewStreet(e.target.value)}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                      <div className="form-group">
                        <label className="form-label">City</label>
                        <input
                          type="text"
                          required
                          className="form-input"
                          placeholder="Bengaluru"
                          value={newCity}
                          onChange={(e) => setNewCity(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">State</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Karnataka"
                          value={newState}
                          onChange={(e) => setNewState(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Pincode</label>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          className="form-input"
                          placeholder="560038"
                          value={newPincode}
                          onChange={(e) => setNewPincode(e.target.value)}
                        />
                      </div>
                    </div>
                    <button type="submit" className="btn btn-gold btn-sm">
                      Save Address
                    </button>
                  </form>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
                  {currentUser.addresses?.map((addr) => (
                    <div
                      key={addr.id}
                      style={{
                        background: '#ffffff',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--border-light)',
                        padding: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>{addr.name || currentUser.name}</span>
                          {addr.isDefault && <Badge variant="green">Default</Badge>}
                        </div>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                          {addr.street}<br />
                          {addr.city}, {addr.state} - <strong>{addr.pincode}</strong>
                        </p>
                      </div>

                      <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '12px', marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => removeAddress(addr.id)}
                          style={{ color: 'var(--accent-paprika)', fontSize: '0.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}
                        >
                          <Trash2 size={14} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Coupons Tab */}
            {activeTab === 'coupons' && (
              <div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '20px' }}>Your Saved Discount Coupons</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                  {coupons.map((c) => (
                    <div key={c.id} style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '20px', border: '2px dashed var(--border-medium)' }}>
                      <div style={{ fontFamily: 'monospace', fontSize: '1.2rem', fontWeight: 900, color: 'var(--accent-gold-dark)', marginBottom: '6px' }}>
                        {c.code}
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>{c.description}</p>
                      <button
                        onClick={() => {
                          if (navigator.clipboard) {
                            navigator.clipboard.writeText(c.code);
                            addToast(`Copied code ${c.code}`, 'success');
                          }
                        }}
                        className="btn btn-secondary btn-sm"
                        style={{ width: '100%' }}
                      >
                        Copy Code
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Profile Tab */}
            {activeTab === 'profile' && (
              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '32px', border: '1px solid var(--border-light)' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '20px' }}>Personal Profile Details</h2>
                <form onSubmit={handleUpdateProfile} style={{ maxWidth: '440px' }}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address (Cannot be changed)</label>
                    <input
                      type="email"
                      disabled
                      className="form-input"
                      value={currentUser.email}
                      style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-input"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Save Profile Changes
                  </button>
                </form>
              </div>
            )}

            {/* 5. Notifications Tab */}
            {activeTab === 'notifications' && (
              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '32px', border: '1px solid var(--border-light)' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '20px' }}>Notification Inbox</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
                    <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--accent-gold-dark)' }}>⚡ New Small-Batch Drop: Ghost Pepper Inferno</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>Our spiciest Assam Bhut Jolokia kettle crisps are now back in limited inventory.</div>
                  </div>
                  <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)' }}>
                    <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--accent-green)' }}>📦 Order ORD-89421 Dispatched</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>Your parcel has been handed over to priority air courier. Expected tomorrow.</div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .account-sidebar { grid-column: span 3 !important; }
          .account-main-panel { grid-column: span 9 !important; }
        }
      `}</style>
    </div>
  );
}
