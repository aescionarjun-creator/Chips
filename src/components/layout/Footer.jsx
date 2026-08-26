import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ShieldCheck, Truck, Sparkles, RefreshCw, Send, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  const { navigate, addToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      addToast('Please enter a valid email address', 'error');
      return;
    }
    addToast('🎉 Welcome to the Crunch Club! Check your inbox for your 10% coupon code.', 'success');
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#181715', color: '#ded9cd', marginTop: 'auto', borderTop: '1px solid #272522' }}>
      {/* Brand Trust Bar */}
      <div style={{ borderBottom: '1px solid #292723', padding: '36px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '24px',
              textAlign: 'center'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: '#262420', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-gold)' }}>
                <Sparkles size={22} />
              </div>
              <h4 style={{ color: '#fff', fontSize: '0.95rem' }}>Small Batch Kettle Cooked</h4>
              <p style={{ fontSize: '0.82rem', color: '#9c9589', maxWidth: '220px' }}>
                Crisped slowly in cold-pressed oils for unmatched acoustic crunch.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: '#262420', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-gold)' }}>
                <ShieldCheck size={22} />
              </div>
              <h4 style={{ color: '#fff', fontSize: '0.95rem' }}>100% Real Farm Ingredients</h4>
              <p style={{ fontSize: '0.82rem', color: '#9c9589', maxWidth: '220px' }}>
                Zero artificial preservatives, zero palm oil, 100% natural spices.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: '#262420', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-gold)' }}>
                <Truck size={22} />
              </div>
              <h4 style={{ color: '#fff', fontSize: '0.95rem' }}>Express Nitro Fresh Delivery</h4>
              <p style={{ fontSize: '0.82rem', color: '#9c9589', maxWidth: '220px' }}>
                Guaranteed crisp in nitrogen-flushed protective packaging.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: '#262420', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-gold)' }}>
                <RefreshCw size={22} />
              </div>
              <h4 style={{ color: '#fff', fontSize: '0.95rem' }}>100% Crunch Guarantee</h4>
              <p style={{ fontSize: '0.82rem', color: '#9c9589', maxWidth: '220px' }}>
                If you don't love the crunch, we replace your bag for free.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div style={{ padding: '64px 0 40px' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '40px',
              marginBottom: '50px'
            }}
          >
            {/* Column 1: Brand Info */}
            <div style={{ gridColumn: 'span 1' }}>
              <div
                onClick={() => navigate('/')}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '16px' }}
              >
                <span style={{ fontSize: '1.6rem' }}>🥔</span>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 900, color: '#fff' }}>
                  CRISPCRAFT<span style={{ color: 'var(--accent-gold)' }}>.</span>
                </span>
              </div>
              <p style={{ fontSize: '0.88rem', color: '#9c9589', lineHeight: 1.6, marginBottom: '20px' }}>
                Handcrafted gourmet chips for discerning snackers. Kettle-cooked in small artisanal batches with authentic single-origin spices and pure cold-pressed oils.
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <a href="#instagram" onClick={(e) => { e.preventDefault(); addToast('Opening Instagram page @crispcraft', 'info'); }} style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#262420', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ded9cd' }}>📷</a>
                <a href="#twitter" onClick={(e) => { e.preventDefault(); addToast('Opening X @crispcraft', 'info'); }} style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#262420', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ded9cd' }}>🐦</a>
                <a href="#youtube" onClick={(e) => { e.preventDefault(); addToast('Opening YouTube channel', 'info'); }} style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#262420', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ded9cd' }}>▶️</a>
              </div>
            </div>

            {/* Column 2: Shop Links */}
            <div>
              <h4 style={{ color: '#fff', fontSize: '1rem', marginBottom: '18px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                Shop Collection
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
                <li><a href="#shop" onClick={(e) => { e.preventDefault(); navigate('/shop'); }}>All Products</a></li>
                <li><a href="#potato" onClick={(e) => { e.preventDefault(); navigate('/category/potato-chips'); }}>Potato Kettle Chips</a></li>
                <li><a href="#banana" onClick={(e) => { e.preventDefault(); navigate('/category/banana-chips'); }}>Kerala Banana Crisps</a></li>
                <li><a href="#spicy" onClick={(e) => { e.preventDefault(); navigate('/category/spicy-chips'); }}>Peri Peri & Spicy Chips</a></li>
                <li><a href="#truffle" onClick={(e) => { e.preventDefault(); navigate('/category/premium'); }}>White Truffle Gourmet</a></li>
                <li><a href="#combos" onClick={(e) => { e.preventDefault(); navigate('/category/combo-packs'); }}>Party Combos & Gift Tins</a></li>
              </ul>
            </div>

            {/* Column 3: Company & Story */}
            <div>
              <h4 style={{ color: '#fff', fontSize: '1rem', marginBottom: '18px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                Our Brand
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
                <li><a href="#about" onClick={(e) => { e.preventDefault(); navigate('/about'); }}>Our Story & Mission</a></li>
                <li><a href="#process" onClick={(e) => { e.preventDefault(); navigate('/process'); }}>The 6-Step Kettle Process</a></li>
                <li><a href="#reviews" onClick={(e) => { e.preventDefault(); navigate('/reviews'); }}>Customer Reviews</a></li>
                <li><a href="#offers" onClick={(e) => { e.preventDefault(); navigate('/offers'); }}>Current Deals & Coupons</a></li>
                <li><a href="#contact" onClick={(e) => { e.preventDefault(); navigate('/contact'); }}>Contact & Store Locator</a></li>
                <li><a href="#admin" onClick={(e) => { e.preventDefault(); navigate('/admin'); }} style={{ color: 'var(--accent-gold)' }}>Admin Management Suite</a></li>
              </ul>
            </div>

            {/* Column 4: Newsletter & Club */}
            <div>
              <h4 style={{ color: '#fff', fontSize: '1rem', marginBottom: '18px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                Get The Crunch First
              </h4>
              <p style={{ fontSize: '0.85rem', color: '#9c9589', marginBottom: '14px', lineHeight: 1.5 }}>
                Subscribe for exclusive limited-batch drops, secret tasting invites, and 10% off your first box.
              </p>
              <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid #3d3934',
                    background: '#22201d',
                    color: '#fff',
                    fontSize: '0.88rem'
                  }}
                />
                <button
                  type="submit"
                  className="btn btn-gold btn-sm"
                  style={{ padding: '10px 16px', borderRadius: 'var(--radius-sm)' }}
                >
                  <span>Subscribe & Save 10%</span>
                  <Send size={14} />
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div
            style={{
              borderTop: '1px solid #292723',
              paddingTop: '28px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
              fontSize: '0.82rem',
              color: '#80796d'
            }}
          >
            <div>
              © {new Date().getFullYear()} CrispCraft Artisanal Foods Pvt Ltd. All rights reserved. FSSAI Lic No: 10023042000891.
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span>UPI • Cards • NetBanking • COD</span>
              <button
                onClick={scrollToTop}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: 'var(--accent-gold)',
                  fontWeight: 600
                }}
              >
                <span>Back to top</span>
                <ArrowUp size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
