import React from 'react';
import { useStore } from '../context/StoreContext';
import { Sparkles, Heart, ShieldCheck, Leaf, Flame, Award, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const { navigate } = useStore();

  return (
    <div className="about-page-wrapper" style={{ background: '#ffffff', minHeight: '80vh' }}>
      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(180deg, #fbf9f4 0%, #ffffff 100%)', padding: '64px 0 40px', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center' }}>
            <span className="section-tag">Our Craft Story</span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', fontWeight: 900, marginBottom: '16px', lineHeight: 1.15 }}>
              Obsessed with the Perfect Acoustic Crunch
            </h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              CrispCraft was born in 2021 from a simple frustration: mass-produced grocery store chips were too thin, drenched in cheap palm oil, and loaded with synthetic flavor dust. We set out to resurrect the lost art of true small-batch kettle cooking.
            </p>
          </div>
        </div>
      </section>

      {/* Story Columns */}
      <section className="section-spacing">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '56px', alignItems: 'center' }}>
            <div>
              <img
                src="/images/process_step3.jpg"
                alt="CrispCraft Kitchen & Kettle Cooking"
                style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', width: '100%', height: '420px', objectFit: 'cover' }}
              />
            </div>

            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '16px' }}>
                From Farm Roots to Gourmet Bags
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '16px' }}>
                We partner exclusively with multi-generational potato growers in Gujarat and Malabar plantain farmers in Kerala. Every potato is harvested at peak starch content and delivered to our artisanal kitchen within 24 hours.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '24px' }}>
                Unlike industrial continuous-fry systems that process tons per hour, our chips are slow-cooked in small 40kg kettles. The natural oil temperature drops upon entering, creating the signature folded, extra-thick, hearty crunch that chip lovers swear by.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                <div style={{ borderLeft: '3px solid var(--accent-gold)', paddingLeft: '14px' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--accent-dark)' }}>100%</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Cold-Pressed Oils Only</div>
                </div>
                <div style={{ borderLeft: '3px solid var(--accent-gold)', paddingLeft: '14px' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--accent-dark)' }}>0g</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Trans Fat or Palm Oil</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="section-spacing" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Guiding Pillars</span>
            <h2 className="section-title">What Sets CrispCraft Apart</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '28px' }}>
            <div style={{ background: '#fff', padding: '32px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <Leaf size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Clean Label Snacking</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Every ingredient is recognizable. Real rock salts, sun-dried chillies, pure coconut oils, and authentic spices.
              </p>
            </div>

            <div style={{ background: '#fff', padding: '32px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <Award size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Unmatched Freshness</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                We nitrogen-seal every bag immediately upon cooling to prevent oxidation, moisture, and crushed chips.
              </p>
            </div>

            <div style={{ background: '#fff', padding: '32px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <Heart size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Fair Farmer Partnerships</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                We pay 25% above market rates directly to local growers, supporting sustainable agricultural communities.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <button onClick={() => navigate('/shop')} className="btn btn-primary btn-lg">
              <span>EXPLORE OUR CHIPS RANGE</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
