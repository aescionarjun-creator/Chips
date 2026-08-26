import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/common/ProductCard';
import CategoryCard from '../components/common/CategoryCard';
import RatingStars from '../components/common/RatingStars';
import Badge from '../components/common/Badge';
import { PROCESS_STAGES, SOCIAL_MOMENTS } from '../data/seedData';
import {
  Sparkles,
  ArrowRight,
  Flame,
  ShieldCheck,
  Truck,
  Heart,
  Star,
  CheckCircle2,
  PackageCheck,
  Leaf,
  Wind,
  Clock,
  Send,
  Zap
} from 'lucide-react';

export default function HomePage() {
  const { banners, categories, products, reviews, navigate, addToast } = useStore();
  const [selectedCategoryTab, setSelectedCategoryTab] = useState('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const bestSellerProducts = products.filter((p) => p.isBestSeller || p.isFeatured);
  const featuredReviews = reviews.filter((r) => r.status === 'Approved');

  const filteredDisplayProducts = selectedCategoryTab === 'All'
    ? bestSellerProducts
    : products.filter((p) => p.category === selectedCategoryTab);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      addToast('Please enter a valid email address', 'error');
      return;
    }
    addToast('🎉 Welcome! You unlocked code "WELCOME10" for 10% off your first order.', 'success');
    setNewsletterEmail('');
  };

  const processIcons = {
    Leaf: Leaf,
    Sparkles: Sparkles,
    Flame: Flame,
    Wind: Wind,
    CheckCircle2: CheckCircle2,
    PackageCheck: PackageCheck
  };

  return (
    <div className="homepage-wrapper">
      {/* 1. HERO SECTION */}
      <section
        style={{
          background: 'linear-gradient(180deg, #fdfcf9 0%, #f7f4ec 100%)',
          padding: 'clamp(40px, 6vw, 80px) 0 clamp(40px, 6vw, 80px)',
          borderBottom: '1px solid var(--border-light)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'clamp(32px, 5vw, 64px)',
              alignItems: 'center'
            }}
          >
            {/* Left Content */}
            <div style={{ zIndex: 2 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'var(--accent-gold-light)',
                  color: 'var(--accent-gold-dark)',
                  border: '1px solid rgba(226, 157, 24, 0.3)',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '16px'
                }}
              >
                <Sparkles size={14} />
                <span>100% Kettle Cooked • Zero Trans Fat</span>
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
                  fontWeight: 900,
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                  marginBottom: '20px',
                  color: 'var(--text-primary)'
                }}
              >
                {banners.heroHeading || 'CRUNCH INTO HAPPINESS'}
              </h1>

              <p
                style={{
                  fontSize: 'clamp(1.05rem, 1.5vw, 1.25rem)',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: '32px',
                  maxWidth: '520px'
                }}
              >
                {banners.heroSubheading || 'Small-batch kettle cooked artisanal potato, plantain and spice chips crafted with cold-pressed oils. Uncompromising crunch in every bag.'}
              </p>

              {/* Action CTAs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
                <button
                  onClick={() => navigate('/shop')}
                  className="btn btn-primary btn-lg"
                  style={{ gap: '10px' }}
                >
                  <span>SHOP NOW</span>
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={() => navigate('/offers')}
                  className="btn btn-secondary btn-lg"
                  style={{ background: '#fff' }}
                >
                  <span>EXPLORE FLAVOURS</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '20px',
                  marginTop: '40px',
                  paddingTop: '24px',
                  borderTop: '1px solid var(--border-medium)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--accent-green)' }} />
                  <span>Cold-Pressed Oils</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--accent-green)' }} />
                  <span>No Artificial Flavors</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--accent-green)' }} />
                  <span>Nitro-Fresh Sealed</span>
                </div>
              </div>
            </div>

            {/* Right Hero Showcase Product Composition */}
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '500px',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  background: '#ffffff',
                  boxShadow: 'var(--shadow-xl)',
                  border: '1px solid var(--border-light)',
                  padding: '24px'
                }}
              >
                <img
                  src={banners.heroImage || '/images/chips_hero_pack.jpg'}
                  alt="CrispCraft Artisanal Chips"
                  style={{
                    width: '100%',
                    height: '380px',
                    objectFit: 'cover',
                    borderRadius: 'var(--radius-lg)'
                  }}
                />

                {/* Floating Product Callout 1 */}
                <div
                  style={{
                    position: 'absolute',
                    top: '40px',
                    left: '40px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(8px)',
                    padding: '10px 16px',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-md)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    border: '1px solid rgba(226, 157, 24, 0.3)'
                  }}
                >
                  <span style={{ fontSize: '1.4rem' }}>🥔</span>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-gold-dark)', textTransform: 'uppercase' }}>Signature</div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 800 }}>Himalayan Pink Salt</div>
                  </div>
                </div>

                {/* Floating Rating Callout 2 */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '40px',
                    right: '40px',
                    background: 'rgba(25, 24, 22, 0.92)',
                    color: '#fff',
                    padding: '12px 18px',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--accent-gold)' }}>4.9★</div>
                  <div style={{ fontSize: '0.78rem', lineHeight: 1.2 }}>
                    <strong>1,200+ Verified</strong><br />Crunch Reviews
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES */}
      <section className="section-spacing" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Gourmet Selection</span>
            <h2 className="section-title">Explore by Chip Category</h2>
            <p className="section-subtitle">
              From thin-cut potato crisps to genuine Kerala Nendran plantains and fiery ghost pepper snacks.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap: '20px'
            }}
          >
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. BEST SELLERS SECTION */}
      <section className="section-spacing" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '36px', gap: '16px' }}>
            <div>
              <span className="section-tag">Fresh Off The Kettle</span>
              <h2 className="section-title" style={{ margin: 0 }}>Most Loved Crunchies</h2>
            </div>

            {/* Category Filter Tabs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {['All', 'Potato Chips', 'Banana Chips', 'Masala Chips', 'Spicy Chips'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedCategoryTab(tab)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 'var(--radius-full)',
                    border: selectedCategoryTab === tab ? '1px solid var(--accent-dark)' : '1px solid var(--border-medium)',
                    background: selectedCategoryTab === tab ? 'var(--accent-dark)' : '#ffffff',
                    color: selectedCategoryTab === tab ? '#ffffff' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid-4">
            {filteredDisplayProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <button
              onClick={() => navigate('/shop')}
              className="btn btn-secondary btn-lg"
              style={{ background: '#fff' }}
            >
              <span>View All {products.length} Products</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (BENEFITS) */}
      <section className="section-spacing" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">The CrispCraft Difference</span>
            <h2 className="section-title">Why Chip Lovers Choose Us</h2>
            <p className="section-subtitle">
              We never compromise on potato heritage, oil purity, or authentic spice sourcing.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '28px'
            }}
          >
            <div style={{ padding: '32px 24px', borderRadius: 'var(--radius-lg)', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                <Leaf size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>100% Farm-Fresh Potatoes</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Sourced directly from local farmers at peak harvest. Sliced whole with skins for rich earthy crunch.
              </p>
            </div>

            <div style={{ padding: '32px 24px', borderRadius: 'var(--radius-lg)', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                <Flame size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Artisanal Kettle Cooked</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Fried in small batches at precise low temperatures using pure cold-pressed groundnut & coconut oils.
              </p>
            </div>

            <div style={{ padding: '32px 24px', borderRadius: 'var(--radius-lg)', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                <ShieldCheck size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Zero Trans Fat & No MSG</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Clean label snacking. No palm oil, no artificial flavor enhancers, no cheap synthetic colors.
              </p>
            </div>

            <div style={{ padding: '32px 24px', borderRadius: 'var(--radius-lg)', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                <PackageCheck size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Nitro-Fresh Pouch Lock</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Food-grade nitrogen flushed foil pouches protect against light and humidity for 9 months of fresh crunch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROMOTIONAL INTERACTIVE BANNER */}
      <section style={{ padding: '0 20px', margin: 'clamp(20px, 4vw, 40px) 0' }}>
        <div
          className="container"
          style={{
            background: 'linear-gradient(135deg, #1f1d1a 0%, #2e2b26 100%)',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(32px, 5vw, 64px)',
            color: '#fff',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '36px',
              alignItems: 'center'
            }}
          >
            <div>
              <span
                style={{
                  background: 'var(--accent-paprika)',
                  color: '#fff',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '5px 12px',
                  borderRadius: 'var(--radius-full)',
                  display: 'inline-block',
                  marginBottom: '14px'
                }}
              >
                {banners.promoBannerTag || 'Limited Batch Drop'}
              </span>

              <h2 style={{ color: '#fff', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.15, marginBottom: '16px' }}>
                {banners.promoBannerTitle || 'BUY 2 GET 1 FREE COMBO WEEKEND'}
              </h2>

              <p style={{ color: '#ded9cd', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '28px', maxWidth: '480px' }}>
                {banners.promoBannerSubtitle || 'Mix & match any 3 gourmet 200g bags. Code WELCOME10 gives an extra 10% off for new snackers.'}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
                <button
                  onClick={() => navigate('/offers')}
                  className="btn btn-gold btn-lg"
                >
                  <Zap size={18} />
                  <span>CLAIM OFFER NOW</span>
                </button>
                <span style={{ fontSize: '0.85rem', color: '#9c9589' }}>
                  ⏳ Offer ends Sunday midnight
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <img
                src="/images/cat_combo.jpg"
                alt="Combo pack chips"
                style={{
                  maxHeight: '300px',
                  borderRadius: 'var(--radius-lg)',
                  objectFit: 'cover',
                  boxShadow: 'var(--shadow-xl)'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. GOURMET SPOTLIGHT (WHITE TRUFFLE & HERBS) */}
      <section className="section-spacing" style={{ background: '#ffffff' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '48px',
              alignItems: 'center'
            }}
          >
            <div>
              <img
                src="/images/cat_truffle.jpg"
                alt="Italian White Truffle Chips"
                style={{
                  borderRadius: 'var(--radius-xl)',
                  width: '100%',
                  height: '420px',
                  objectFit: 'cover',
                  boxShadow: 'var(--shadow-lg)'
                }}
              />
            </div>

            <div>
              <span className="section-tag">Signature Reserve</span>
              <h2 className="section-title">Italian White Truffle & Sea Salt Gourmet Crisps</h2>
              <p className="section-subtitle" style={{ marginBottom: '20px' }}>
                Handcrafted for epicureans. We infuse freshly harvested Alba white truffle aroma into slow kettle cooked crisps, seasoned with coarse sun-evaporated Mediterranean sea salt crystals.
              </p>

              <div style={{ display: 'flex', gap: '16px', marginBottom: '28px' }}>
                <div style={{ borderLeft: '3px solid var(--accent-gold)', paddingLeft: '12px' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>Tuber Magnatum</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Genuine Alba Truffle Extract</div>
                </div>
                <div style={{ borderLeft: '3px solid var(--accent-gold)', paddingLeft: '12px' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>1.4mm Cut</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Extra-Thick Hearty Kettle Crunch</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() => navigate('/product/prod-007')}
                  className="btn btn-primary"
                >
                  <span>Experience Truffle Gourmet • ₹145</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. OUR 6-STEP KETTLE PROCESS PREVIEW */}
      <section className="section-spacing" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Artisanal Method</span>
            <h2 className="section-title">How We Cook Every Batch</h2>
            <p className="section-subtitle">
              Precision temperature, cold-pressed oils, and acoustic fracture checks.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '20px'
            }}
          >
            {PROCESS_STAGES.map((stage) => {
              const IconComponent = processIcons[stage.icon] || Sparkles;
              return (
                <div
                  key={stage.step}
                  style={{
                    background: '#ffffff',
                    borderRadius: 'var(--radius-lg)',
                    padding: '24px 18px',
                    border: '1px solid var(--border-light)',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <IconComponent size={20} />
                    </div>
                    <span style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--border-medium)', fontFamily: 'var(--font-heading)' }}>
                      {stage.step}
                    </span>
                  </div>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '6px' }}>{stage.title}</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{stage.desc}</p>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <button
              onClick={() => navigate('/process')}
              className="btn btn-outline"
            >
              <span>DISCOVER OUR FULL PROCESS</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER REVIEWS */}
      <section className="section-spacing" style={{ background: '#ffffff' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Verified Snackers</span>
            <h2 className="section-title">Loved by Over 50,000 Crunch Fans</h2>
            <p className="section-subtitle">
              Read real reviews from genuine customers across India.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px'
            }}
          >
            {featuredReviews.slice(0, 3).map((rev) => (
              <div
                key={rev.id}
                style={{
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '24px',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <RatingStars rating={rev.rating} count={null} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rev.date}</span>
                </div>

                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px' }}>
                  "{rev.title}"
                </h4>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px', flex: 1 }}>
                  {rev.comment}
                </p>

                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>{rev.author}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rev.location} • Verified Buyer</div>
                  </div>
                  <Badge variant="green">Verified</Badge>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <button
              onClick={() => navigate('/reviews')}
              className="btn btn-secondary"
            >
              <span>Read All Customer Reviews</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 9. SOCIAL GALLERY / SNACKING MOMENTS */}
      <section className="section-spacing" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">#CrispCraftMoments</span>
            <h2 className="section-title">Follow Our Crunch Journey</h2>
            <p className="section-subtitle">
              Tag @crispcraft on Instagram for a chance to win a free monthly tasting hamper.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '16px'
            }}
          >
            {SOCIAL_MOMENTS.map((item) => (
              <div
                key={item.id}
                style={{
                  position: 'relative',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  background: '#ffffff',
                  boxShadow: 'var(--shadow-xs)',
                  border: '1px solid var(--border-light)'
                }}
              >
                <img
                  src={item.image}
                  alt={item.user}
                  style={{ width: '100%', height: '240px', objectFit: 'cover' }}
                />
                <div style={{ padding: '12px' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-gold-dark)' }}>{item.user}</div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. NEWSLETTER CALLOUT */}
      <section className="section-spacing" style={{ background: '#ffffff', borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <div
            style={{
              maxWidth: '680px',
              margin: '0 auto',
              textAlign: 'center',
              background: 'linear-gradient(180deg, #fbf9f4 0%, #f4f0e6 100%)',
              padding: 'clamp(36px, 5vw, 56px)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '12px' }}>🎁</span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>GET THE CRUNCH FIRST</h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.6 }}>
              Join our VIP Crunch Club. Receive secret single-origin drop announcements, seasonal tasting flights, and get <strong>10% OFF</strong> your first order immediately.
            </p>

            <form onSubmit={handleSubscribe} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                style={{
                  flex: '1 1 260px',
                  maxWidth: '380px',
                  padding: '14px 18px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-medium)',
                  background: '#ffffff',
                  fontSize: '0.95rem'
                }}
              />
              <button
                type="submit"
                className="btn btn-primary"
                style={{ padding: '14px 28px' }}
              >
                <span>SUBSCRIBE</span>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
