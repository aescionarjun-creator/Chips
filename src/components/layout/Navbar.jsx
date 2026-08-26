import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Shield,
  LogOut,
  Package,
  MapPin,
  Flame,
  Tag,
  Settings,
  Volume2,
  VolumeX
} from 'lucide-react';
import { toggleSound, getSoundStatus, playCrunchSound } from '../../utils/audio';

export default function Navbar() {
  const {
    currentPath,
    navigate,
    cartCount,
    wishlist,
    categories,
    setIsCartDrawerOpen,
    setIsSearchOpen
  } = useStore();

  const { currentUser, isAdminAuthenticated, setIsAuthModalOpen, setAuthModalMode, logout } = useAuth();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(() => getSoundStatus());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
    setIsCategoryDropdownOpen(false);
    setIsUserDropdownOpen(false);
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Shop All', path: '/shop' },
    { label: 'Categories', isDropdown: true },
    { label: 'Deals & Offers', path: '/offers', badge: 'Sale' },
    { label: 'Our Process', path: '/process' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: isScrolled ? 'rgba(255, 255, 255, 0.94)' : '#ffffff',
          backdropFilter: isScrolled ? 'blur(10px)' : 'none',
          borderBottom: '1px solid var(--border-light)',
          transition: 'all var(--transition-fast)',
          boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.06)' : 'none'
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '74px' }}>
          {/* Mobile Hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="btn-icon"
              style={{ display: 'flex' }}
              aria-label="Open mobile menu"
            >
              <Menu size={20} />
            </button>

            {/* Logo */}
            <div
              onClick={() => handleNav('/')}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', userSelect: 'none' }}
            >
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'var(--accent-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.3rem'
                }}
              >
                🥔
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.35rem',
                    fontWeight: 900,
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                    color: 'var(--text-primary)'
                  }}
                >
                  CRISPCRAFT<span style={{ color: 'var(--accent-gold)' }}>.</span>
                </span>
                <span style={{ fontSize: '0.62rem', letterSpacing: '0.15em', fontWeight: 700, color: 'var(--accent-gold-dark)', textTransform: 'uppercase' }}>
                  Artisanal Kettle Chips
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav style={{ display: 'none' }} className="desktop-nav">
            <ul style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
              {navLinks.map((link, idx) => {
                if (link.isDropdown) {
                  return (
                    <li
                      key={idx}
                      style={{ position: 'relative' }}
                      onMouseEnter={() => setIsCategoryDropdownOpen(true)}
                      onMouseLeave={() => setIsCategoryDropdownOpen(false)}
                    >
                      <button
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.92rem',
                          fontWeight: 600,
                          color: isCategoryDropdownOpen ? 'var(--accent-gold-dark)' : 'var(--text-primary)',
                          padding: '8px 0'
                        }}
                      >
                        <span>Categories</span>
                        <ChevronDown size={14} style={{ transform: isCategoryDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 200ms ease' }} />
                      </button>

                      {/* Dropdown Menu */}
                      {isCategoryDropdownOpen && (
                        <div
                          style={{
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            width: '260px',
                            background: '#ffffff',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: 'var(--shadow-lg)',
                            border: '1px solid var(--border-light)',
                            padding: '10px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            animation: 'fadeIn 150ms ease'
                          }}
                        >
                          {categories.map((cat) => (
                            <div
                              key={cat.id}
                              onClick={() => handleNav(`/category/${cat.slug}`)}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: '8px 12px',
                                borderRadius: 'var(--radius-sm)',
                                cursor: 'pointer',
                                transition: 'background var(--transition-fast)'
                              }}
                              onMouseEnter={(e) => (e.currentTarget.style.background = '#fbf9f4')}
                              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                            >
                              <img src={cat.image} alt="" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
                              <div>
                                <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{cat.name}</div>
                                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{cat.itemCount} varieties</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                }

                const isActive = currentPath === link.path;
                return (
                  <li key={idx}>
                    <button
                      onClick={() => handleNav(link.path)}
                      style={{
                        fontSize: '0.92rem',
                        fontWeight: isActive ? 700 : 600,
                        color: isActive ? 'var(--accent-gold-dark)' : 'var(--text-primary)',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <span>{link.label}</span>
                      {link.badge && (
                        <span style={{ fontSize: '0.65rem', fontWeight: 700, background: 'var(--accent-paprika)', color: '#fff', padding: '1px 6px', borderRadius: 'var(--radius-full)' }}>
                          {link.badge}
                        </span>
                      )}
                      {isActive && (
                        <span style={{ position: 'absolute', bottom: '-4px', left: 0, right: 0, height: '2px', background: 'var(--accent-gold)' }} />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Action Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Audio Crunch FX Toggle */}
            <button
              onClick={() => {
                const next = toggleSound();
                setSoundEnabled(next);
                if (next) playCrunchSound();
              }}
              className="btn-icon"
              aria-label={soundEnabled ? 'Disable crunch audio FX' : 'Enable crunch audio FX'}
              title={soundEnabled ? 'Crunch Audio FX: ON' : 'Crunch Audio FX: OFF'}
              style={{ color: soundEnabled ? 'var(--accent-gold-dark)' : 'var(--text-muted)' }}
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>

            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="btn-icon"
              aria-label="Open search"
              title="Search"
            >
              <Search size={19} />
            </button>

            {/* Wishlist Trigger */}
            <button
              onClick={() => handleNav('/wishlist')}
              className="btn-icon"
              style={{ position: 'relative' }}
              aria-label="Wishlist"
              title="Wishlist"
            >
              <Heart size={19} />
              {wishlist.length > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-2px',
                    right: '-2px',
                    background: 'var(--accent-paprika)',
                    color: '#fff',
                    fontSize: '0.65rem',
                    fontWeight: 800,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid #fff'
                  }}
                >
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="btn-icon"
              style={{ position: 'relative', background: cartCount > 0 ? 'var(--accent-gold-light)' : 'var(--bg-secondary)', borderColor: cartCount > 0 ? 'rgba(226, 157, 24, 0.4)' : 'var(--border-light)' }}
              aria-label="Shopping Cart"
              title="View Cart"
            >
              <ShoppingBag size={19} style={{ color: cartCount > 0 ? 'var(--accent-gold-dark)' : 'inherit' }} />
              {cartCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-2px',
                    right: '-2px',
                    background: 'var(--accent-dark)',
                    color: '#fff',
                    fontSize: '0.65rem',
                    fontWeight: 800,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid #fff'
                  }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Account Button with Dropdown */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => {
                  if (!currentUser) {
                    setAuthModalMode('login');
                    setIsAuthModalOpen(true);
                  } else {
                    setIsUserDropdownOpen(!isUserDropdownOpen);
                  }
                }}
                className="btn-icon"
                aria-label="User Account"
                title={currentUser ? currentUser.name : 'Sign In'}
              >
                {currentUser?.avatar ? (
                  <img src={currentUser.avatar} alt="" style={{ width: '26px', height: '26px', borderRadius: '50%' }} />
                ) : (
                  <User size={19} />
                )}
              </button>

              {/* Account Dropdown */}
              {isUserDropdownOpen && currentUser && (
                <div
                  style={{
                    position: 'absolute',
                    top: '110%',
                    right: 0,
                    width: '230px',
                    background: '#ffffff',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-xl)',
                    border: '1px solid var(--border-light)',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    zIndex: 110,
                    animation: 'slideUp 150ms ease'
                  }}
                >
                  <div style={{ padding: '8px', borderBottom: '1px solid var(--border-light)', marginBottom: '4px' }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>{currentUser.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{currentUser.email}</div>
                  </div>

                  <div
                    onClick={() => handleNav('/account')}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = '#fbf9f4')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <Package size={15} />
                    <span>My Orders & Profile</span>
                  </div>

                  <div
                    onClick={() => handleNav('/track-order')}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = '#fbf9f4')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <MapPin size={15} />
                    <span>Track Active Order</span>
                  </div>

                  <div
                    onClick={() => handleNav('/admin')}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-paprika)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = '#fdf0eb')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <Shield size={15} />
                    <span>Admin Control Suite</span>
                  </div>

                  <div
                    onClick={() => {
                      logout();
                      setIsUserDropdownOpen(false);
                    }}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.85rem', color: '#dc2626', borderTop: '1px solid var(--border-light)', marginTop: '4px' }}
                  >
                    <LogOut size={15} />
                    <span>Sign Out</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Admin Access Button */}
            <button
              onClick={() => handleNav('/admin')}
              className="btn btn-secondary btn-sm"
              style={{ display: 'none', padding: '6px 12px', fontSize: '0.78rem', gap: '4px' }}
              id="admin-quick-btn"
            >
              <Settings size={13} />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="drawer-overlay drawer-left" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px', borderBottom: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.5rem' }}>🥔</span>
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.2rem' }}>CrispCraft</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="btn-icon" aria-label="Close menu">
                <X size={18} />
              </button>
            </div>

            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Menu</div>
              <button onClick={() => handleNav('/')} style={{ textAlign: 'left', fontSize: '1.05rem', fontWeight: 700 }}>Home</button>
              <button onClick={() => handleNav('/shop')} style={{ textAlign: 'left', fontSize: '1.05rem', fontWeight: 700 }}>Shop All Chips</button>
              <button onClick={() => handleNav('/offers')} style={{ textAlign: 'left', fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent-paprika)' }}>🔥 Offers & Deals</button>
              <button onClick={() => handleNav('/process')} style={{ textAlign: 'left', fontSize: '1.05rem', fontWeight: 600 }}>Our Kettle Process</button>
              <button onClick={() => handleNav('/reviews')} style={{ textAlign: 'left', fontSize: '1.05rem', fontWeight: 600 }}>Customer Reviews</button>
              <button onClick={() => handleNav('/about')} style={{ textAlign: 'left', fontSize: '1.05rem', fontWeight: 600 }}>Our Story</button>
              <button onClick={() => handleNav('/contact')} style={{ textAlign: 'left', fontSize: '1.05rem', fontWeight: 600 }}>Contact & FAQ</button>

              <div style={{ height: '1px', background: 'var(--border-light)', margin: '8px 0' }} />

              <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Categories</div>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleNav(`/category/${c.slug}`)}
                  style={{ textAlign: 'left', fontSize: '0.92rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}
                >
                  <span>{c.name}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.itemCount}</span>
                </button>
              ))}

              <div style={{ height: '1px', background: 'var(--border-light)', margin: '8px 0' }} />

              <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Portals</div>
              <button onClick={() => handleNav('/account')} style={{ textAlign: 'left', fontSize: '0.95rem', fontWeight: 600 }}>My Orders & Account</button>
              <button onClick={() => handleNav('/track-order')} style={{ textAlign: 'left', fontSize: '0.95rem', fontWeight: 600 }}>Track Shipment</button>
              <button
                onClick={() => handleNav('/admin')}
                style={{
                  textAlign: 'left',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  color: 'var(--accent-paprika)',
                  background: 'var(--accent-paprika-light)',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)'
                }}
              >
                🛡️ Admin Management Panel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global CSS helper for desktop nav */}
      <style>{`
        @media (min-width: 900px) {
          .desktop-nav { display: block !important; }
          #admin-quick-btn { display: inline-flex !important; }
        }
      `}</style>
    </>
  );
}
