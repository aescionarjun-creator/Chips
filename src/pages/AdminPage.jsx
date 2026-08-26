import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import Badge from '../components/common/Badge';
import RatingStars from '../components/common/RatingStars';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Warehouse,
  ShoppingBag,
  Users,
  MessageSquare,
  Tag,
  Sliders,
  BarChart3,
  Bell,
  ArrowLeft,
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  Search,
  Truck,
  TrendingUp,
  AlertTriangle,
  RefreshCw,
  Sparkles,
  DollarSign,
  Eye
} from 'lucide-react';

export default function AdminPage() {
  const {
    products,
    categories,
    orders,
    reviews,
    coupons,
    banners,
    saveProduct,
    deleteProduct,
    restockProduct,
    saveCategory,
    deleteCategory,
    updateOrderStatus,
    updateReviewStatus,
    toggleFeatureReview,
    deleteReview,
    saveCoupon,
    deleteCoupon,
    setBanners,
    navigate,
    addToast
  } = useStore();

  const { currentUser } = useAuth();

  const [activeAdminTab, setActiveAdminTab] = useState('dashboard');
  const [adminSearch, setAdminSearch] = useState('');

  // Product Edit Modal State
  const [editingProduct, setEditingProduct] = useState(null);
  const [showProductModal, setShowProductModal] = useState(false);

  // Category Edit Modal State
  const [editingCategory, setEditingCategory] = useState(null);
  const [showCategoryModal, setShowCategoryModal] = useState(false);

  // Coupon Edit Modal State
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [showCouponModal, setShowCouponModal] = useState(false);

  // Banner State
  const [announcementInput, setAnnouncementInput] = useState(banners.announcementText);
  const [heroHeadingInput, setHeroHeadingInput] = useState(banners.heroHeading);
  const [heroSubheadingInput, setHeroSubheadingInput] = useState(banners.heroSubheading);
  const [heroImageInput, setHeroImageInput] = useState(banners.heroImage);
  const [promoTitleInput, setPromoTitleInput] = useState(banners.promoBannerTitle);
  const [promoSubtitleInput, setPromoSubtitleInput] = useState(banners.promoBannerSubtitle);

  // Calculate High-level Dashboard Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const totalOrdersCount = orders.length;
  const avgOrderValue = Math.round(totalRevenue / (totalOrdersCount || 1));
  const lowStockProducts = products.filter((p) => p.stock < 60);

  // Product Form State
  const [pName, setPName] = useState('');
  const [pCategory, setPCategory] = useState('Potato Chips');
  const [pSpice, setPSpice] = useState('Mild');
  const [pFlavor, setPFlavor] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pImage, setPImage] = useState('');
  const [pPrice50, setPPrice50] = useState(45);
  const [pPrice100, setPPrice100] = useState(85);
  const [pPrice200, setPPrice200] = useState(160);
  const [pPrice500, setPPrice500] = useState(375);
  const [pStock, setPStock] = useState(100);

  const openProductCreate = () => {
    setEditingProduct(null);
    setPName('');
    setPCategory('Potato Chips');
    setPSpice('Mild');
    setPFlavor('');
    setPDesc('');
    setPImage('https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80');
    setPPrice50(45);
    setPPrice100(85);
    setPPrice200(160);
    setPPrice500(375);
    setPStock(100);
    setShowProductModal(true);
  };

  const openProductEdit = (prod) => {
    setEditingProduct(prod);
    setPName(prod.name);
    setPCategory(prod.category);
    setPSpice(prod.spiceLevel || 'Mild');
    setPFlavor(prod.flavorProfile || '');
    setPDesc(prod.description);
    setPImage(prod.images[0]);
    setPPrice50(prod.variants.find((v) => v.weight === '50g')?.price || 45);
    setPPrice100(prod.variants.find((v) => v.weight === '100g')?.price || 85);
    setPPrice200(prod.variants.find((v) => v.weight === '200g')?.price || 160);
    setPPrice500(prod.variants.find((v) => v.weight === '500g')?.price || 375);
    setPStock(prod.stock || 100);
    setShowProductModal(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const productPayload = {
      ...(editingProduct || {}),
      name: pName,
      category: pCategory,
      categorySlug: pCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      spiceLevel: pSpice,
      flavorProfile: pFlavor || 'Artisanal Savory',
      description: pDesc,
      images: [pImage, ...(editingProduct?.images?.slice(1) || [])],
      stock: Number(pStock),
      variants: [
        { weight: '50g', price: Number(pPrice50), originalPrice: Math.round(Number(pPrice50) * 1.2), discountPercent: 17 },
        { weight: '100g', price: Number(pPrice100), originalPrice: Math.round(Number(pPrice100) * 1.2), discountPercent: 17 },
        { weight: '200g', price: Number(pPrice200), originalPrice: Math.round(Number(pPrice200) * 1.2), discountPercent: 17 },
        { weight: '500g', price: Number(pPrice500), originalPrice: Math.round(Number(pPrice500) * 1.2), discountPercent: 17 }
      ]
    };
    saveProduct(productPayload);
    setShowProductModal(false);
  };

  // Category Form State
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catImage, setCatImage] = useState('');

  const openCategoryCreate = () => {
    setEditingCategory(null);
    setCatName('');
    setCatDesc('');
    setCatImage('https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=600&q=80');
    setShowCategoryModal(true);
  };

  const openCategoryEdit = (cat) => {
    setEditingCategory(cat);
    setCatName(cat.name);
    setCatDesc(cat.description);
    setCatImage(cat.image);
    setShowCategoryModal(true);
  };

  const handleSaveCategory = (e) => {
    e.preventDefault();
    saveCategory({
      ...(editingCategory || {}),
      name: catName,
      description: catDesc,
      image: catImage
    });
    setShowCategoryModal(false);
  };

  // Coupon Form State
  const [couponCode, setCouponCode] = useState('');
  const [couponDisc, setCouponDisc] = useState(10);
  const [couponMin, setCouponMin] = useState(299);
  const [couponDesc, setCouponDesc] = useState('');

  const openCouponCreate = () => {
    setEditingCoupon(null);
    setCouponCode('');
    setCouponDisc(10);
    setCouponMin(299);
    setCouponDesc('');
    setShowCouponModal(true);
  };

  const handleSaveCoupon = (e) => {
    e.preventDefault();
    saveCoupon({
      ...(editingCoupon || {}),
      code: couponCode.toUpperCase(),
      discountType: 'percentage',
      discountValue: Number(couponDisc),
      minOrderAmount: Number(couponMin),
      description: couponDesc || `${couponDisc}% OFF on orders above ₹${couponMin}`,
      expiresAt: '2026-12-31'
    });
    setShowCouponModal(false);
  };

  const handleSaveBanners = (e) => {
    e.preventDefault();
    setBanners({
      announcementText: announcementInput,
      heroHeading: heroHeadingInput,
      heroSubheading: heroSubheadingInput,
      heroImage: heroImageInput,
      promoBannerTitle: promoTitleInput,
      promoBannerSubtitle: promoSubtitleInput,
      promoBannerTag: banners.promoBannerTag || 'Limited Batch Drop'
    });
    addToast('Storefront announcement & hero banners updated live!', 'success');
  };

  const adminNavItems = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products & Flavors', icon: Package, count: products.length },
    { id: 'categories', label: 'Chip Categories', icon: FolderTree, count: categories.length },
    { id: 'inventory', label: 'Inventory & Restock', icon: Warehouse, alert: lowStockProducts.length },
    { id: 'orders', label: 'Order Fulfillment', icon: ShoppingBag, count: orders.length },
    { id: 'reviews', label: 'Review Moderation', icon: MessageSquare, count: reviews.length },
    { id: 'coupons', label: 'Coupons & Discounts', icon: Tag, count: coupons.length },
    { id: 'banners', label: 'Banners & Hero Editor', icon: Sliders },
    { id: 'analytics', label: 'Sales Analytics', icon: BarChart3 }
  ];

  return (
    <div className="admin-page-wrapper" style={{ background: '#f5f4ef', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Admin Top Navigation */}
      <header style={{ background: '#1c1b18', color: '#fff', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 120 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '1.6rem' }}>🛡️</span>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 900, color: 'var(--accent-gold)' }}>
              CRISPCRAFT CONTROL SUITE
            </div>
            <div style={{ fontSize: '0.72rem', color: '#9c9589' }}>Artisanal Food Brand & Inventory Management</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={() => navigate('/')}
            className="btn btn-sm"
            style={{ background: '#2c2a26', color: '#fff', border: '1px solid #3d3934' }}
          >
            <ArrowLeft size={14} />
            <span>Storefront</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#ded9cd' }}>
            <img
              src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80"
              alt=""
              style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1.5px solid var(--accent-gold)' }}
            />
            <span>Chef Rajat (Admin)</span>
          </div>
        </div>
      </header>

      {/* Admin Body (Sidebar + Content) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', flex: 1 }}>
        {/* Admin Sidebar */}
        <aside style={{ gridColumn: 'span 12' }} className="admin-nav-sidebar">
          <div style={{ background: '#22201d', padding: '20px 14px', height: '100%', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {adminNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeAdminTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveAdminTab(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    background: isActive ? 'var(--accent-gold)' : 'transparent',
                    color: isActive ? '#191816' : '#ded9cd',
                    fontWeight: isActive ? 800 : 600,
                    fontSize: '0.88rem',
                    textAlign: 'left',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Icon size={17} />
                    <span>{item.label}</span>
                  </div>
                  {item.alert ? (
                    <span style={{ fontSize: '0.72rem', background: '#dc2626', color: '#fff', padding: '1px 6px', borderRadius: 'var(--radius-full)', fontWeight: 800 }}>
                      {item.alert} Low
                    </span>
                  ) : item.count !== undefined ? (
                    <span style={{ fontSize: '0.72rem', background: isActive ? 'rgba(0,0,0,0.15)' : '#33302b', color: isActive ? '#000' : '#b8b3a8', padding: '1px 7px', borderRadius: 'var(--radius-full)' }}>
                      {item.count}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Content Area */}
        <main style={{ gridColumn: 'span 12', padding: '28px' }} className="admin-content-area">
          {/* TAB 1: EXECUTIVE DASHBOARD */}
          {activeAdminTab === 'dashboard' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <h1 style={{ fontSize: '1.6rem', fontWeight: 900 }}>Executive Overview</h1>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Live sales, store operations, and warehouse alerts.</p>
                </div>
                <button onClick={() => addToast('Live metrics refreshed from storage', 'info')} className="btn btn-secondary btn-sm" style={{ background: '#fff' }}>
                  <RefreshCw size={14} />
                  <span>Refresh Metrics</span>
                </button>
              </div>

              {/* KPI Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-xs)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Revenue</div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', margin: '4px 0' }}>
                    ₹{totalRevenue.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-green)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <TrendingUp size={14} />
                    <span>+24.6% this month</span>
                  </div>
                </div>

                <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-xs)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Orders Fulfilled</div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', margin: '4px 0' }}>
                    {totalOrdersCount}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-green)', fontWeight: 600 }}>100% on-time dispatch</div>
                </div>

                <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-xs)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Average Order Value</div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', margin: '4px 0' }}>
                    ₹{avgOrderValue}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold-dark)', fontWeight: 600 }}>Combo bundles driving growth</div>
                </div>

                <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-xs)' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Low Stock SKUs</div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: lowStockProducts.length > 0 ? 'var(--accent-paprika)' : 'var(--accent-green)', margin: '4px 0' }}>
                    {lowStockProducts.length}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Under 60 bags threshold</div>
                </div>
              </div>

              {/* Dynamic SVG Revenue Chart & Recent Orders */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '24px' }}>
                {/* SVG Chart */}
                <div style={{ gridColumn: 'span 12', background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '24px', border: '1px solid var(--border-light)' }} className="admin-chart-box">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Weekly Crunch Revenue Trend (₹)</h3>
                    <span className="badge badge-gold">Last 7 Days</span>
                  </div>

                  <div style={{ height: '180px', display: 'flex', alignItems: 'flex-end', gap: '16px', paddingTop: '20px' }}>
                    {[
                      { day: 'Mon', amount: 8400, height: 45 },
                      { day: 'Tue', amount: 11200, height: 60 },
                      { day: 'Wed', amount: 9800, height: 52 },
                      { day: 'Thu', amount: 14500, height: 78 },
                      { day: 'Fri', amount: 18900, height: 95 },
                      { day: 'Sat', amount: 22400, height: 100 },
                      { day: 'Sun', amount: 16800, height: 85 }
                    ].map((bar) => (
                      <div key={bar.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', height: '100%', justifyContent: 'flex-end' }}>
                        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>₹{bar.amount}</div>
                        <div
                          style={{
                            width: '100%',
                            height: `${bar.height}%`,
                            background: 'linear-gradient(180deg, var(--accent-gold) 0%, var(--accent-gold-dark) 100%)',
                            borderRadius: '6px 6px 0 0',
                            transition: 'height 400ms ease'
                          }}
                        />
                        <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{bar.day}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Orders List */}
                <div style={{ gridColumn: 'span 12', background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '24px', border: '1px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Recent Customer Orders</h3>
                    <button onClick={() => setActiveAdminTab('orders')} style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-gold-dark)' }}>
                      View All →
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {orders.slice(0, 4).map((ord) => (
                      <div key={ord.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-secondary)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
                        <div>
                          <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{ord.id} • {ord.customer?.name}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{ord.items?.length} items • {ord.paymentMethod}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontWeight: 900 }}>₹{ord.total}</div>
                          <span className={`badge ${ord.status === 'Delivered' ? 'badge-green' : 'badge-gold'}`} style={{ fontSize: '0.68rem' }}>
                            {ord.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS CRUD */}
          {activeAdminTab === 'products' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <h1 style={{ fontSize: '1.6rem', fontWeight: 900 }}>Products Catalog Management</h1>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Add new chip varieties, adjust prices, weights, and images.</p>
                </div>
                <button onClick={openProductCreate} className="btn btn-primary btn-sm">
                  <Plus size={16} />
                  <span>Add New Product</span>
                </button>
              </div>

              {/* Product Table */}
              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                  <thead style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
                    <tr>
                      <th style={{ padding: '14px 18px', fontWeight: 700 }}>Product</th>
                      <th style={{ padding: '14px 18px', fontWeight: 700 }}>Category</th>
                      <th style={{ padding: '14px 18px', fontWeight: 700 }}>Spice Level</th>
                      <th style={{ padding: '14px 18px', fontWeight: 700 }}>Base Price (100g)</th>
                      <th style={{ padding: '14px 18px', fontWeight: 700 }}>Stock</th>
                      <th style={{ padding: '14px 18px', fontWeight: 700 }}>Status</th>
                      <th style={{ padding: '14px 18px', textAlign: 'right', fontWeight: 700 }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '14px 18px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <img src={p.images[0]} alt="" style={{ width: '40px', height: '40px', objectFit: 'contain', background: '#fbf9f4', borderRadius: 'var(--radius-xs)', padding: '2px' }} />
                            <strong style={{ fontSize: '0.92rem' }}>{p.name}</strong>
                          </div>
                        </td>
                        <td style={{ padding: '14px 18px', color: 'var(--text-secondary)' }}>{p.category}</td>
                        <td style={{ padding: '14px 18px' }}>
                          <Badge variant={p.spiceLevel === 'Fiery' || p.spiceLevel === 'Extreme' ? 'sale' : 'gold'}>
                            {p.spiceLevel || 'Mild'}
                          </Badge>
                        </td>
                        <td style={{ padding: '14px 18px', fontWeight: 800 }}>₹{p.variants[0]?.price}</td>
                        <td style={{ padding: '14px 18px' }}>
                          <span style={{ fontWeight: 700, color: p.stock < 60 ? 'var(--accent-paprika)' : 'var(--accent-green)' }}>
                            {p.stock} bags
                          </span>
                        </td>
                        <td style={{ padding: '14px 18px' }}>
                          <Badge variant="green">{p.status || 'Active'}</Badge>
                        </td>
                        <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                            <button onClick={() => openProductEdit(p)} className="btn-icon" style={{ width: '32px', height: '32px' }} title="Edit">
                              <Edit2 size={14} />
                            </button>
                            <button onClick={() => deleteProduct(p.id)} className="btn-icon" style={{ width: '32px', height: '32px', color: '#dc2626' }} title="Delete">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES CRUD */}
          {activeAdminTab === 'categories' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <h1 style={{ fontSize: '1.6rem', fontWeight: 900 }}>Category Manager</h1>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Organize storefront collections and category hero banners.</p>
                </div>
                <button onClick={openCategoryCreate} className="btn btn-primary btn-sm">
                  <Plus size={16} />
                  <span>Add Category</span>
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
                {categories.map((c) => (
                  <div key={c.id} style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '20px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column' }}>
                    <img src={c.image} alt="" style={{ height: '140px', width: '100%', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '14px' }} />
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '4px' }}>{c.name}</h3>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '16px', flex: 1 }}>{c.description}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '12px' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-gold-dark)' }}>{c.itemCount || 0} varieties</span>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button onClick={() => openCategoryEdit(c)} className="btn-icon" style={{ width: '32px', height: '32px' }}><Edit2 size={14} /></button>
                        <button onClick={() => deleteCategory(c.id)} className="btn-icon" style={{ width: '32px', height: '32px', color: '#dc2626' }}><Trash2 size={14} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: INVENTORY & RESTOCK */}
          {activeAdminTab === 'inventory' && (
            <div>
              <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '1.6rem', fontWeight: 900 }}>Inventory & Warehouse Stock</h1>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Instant batch replenishment and low stock triggers.</p>
              </div>

              <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                  <thead style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
                    <tr>
                      <th style={{ padding: '14px 18px' }}>Product</th>
                      <th style={{ padding: '14px 18px' }}>SKU</th>
                      <th style={{ padding: '14px 18px' }}>Available Bags</th>
                      <th style={{ padding: '14px 18px' }}>Stock Alert</th>
                      <th style={{ padding: '14px 18px', textAlign: 'right' }}>Quick Restock</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '14px 18px', fontWeight: 700 }}>{p.name}</td>
                        <td style={{ padding: '14px 18px', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{p.sku || 'CC-SKU-01'}</td>
                        <td style={{ padding: '14px 18px', fontWeight: 900, fontSize: '1rem' }}>{p.stock}</td>
                        <td style={{ padding: '14px 18px' }}>
                          {p.stock < 60 ? (
                            <Badge variant="sale">Low Inventory</Badge>
                          ) : (
                            <Badge variant="green">Sufficient</Badge>
                          )}
                        </td>
                        <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                            <button onClick={() => restockProduct(p.id, 25)} className="btn btn-secondary btn-sm" style={{ padding: '4px 10px', fontSize: '0.78rem' }}>
                              +25 Bags
                            </button>
                            <button onClick={() => restockProduct(p.id, 100)} className="btn btn-gold btn-sm" style={{ padding: '4px 10px', fontSize: '0.78rem' }}>
                              +100 Bags
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: ORDERS FULFILLMENT */}
          {activeAdminTab === 'orders' && (
            <div>
              <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '1.6rem', fontWeight: 900 }}>Customer Orders Pipeline</h1>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Manage fulfillment stages from Confirmation to Courier Delivery.</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {orders.map((ord) => (
                  <div key={ord.id} style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '24px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-xs)' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--border-light)', paddingBottom: '16px', marginBottom: '16px' }}>
                      <div>
                        <div style={{ fontSize: '1.15rem', fontWeight: 900 }}>Order {ord.id}</div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          Customer: <strong>{ord.customer?.name}</strong> • {ord.customer?.email} • {ord.customer?.phone}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                          Ship to: {ord.customer?.address}, {ord.customer?.city}, {ord.customer?.state} - {ord.customer?.pincode}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '1.25rem', fontWeight: 900, fontFamily: 'var(--font-heading)' }}>
                          ₹{ord.total}
                        </span>

                        {/* Status Updater Dropdown */}
                        <select
                          value={ord.status}
                          onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                          className="form-select"
                          style={{ width: 'auto', padding: '6px 12px', fontWeight: 700, fontSize: '0.85rem' }}
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="Processing">Processing</option>
                          <option value="Packed in Nitro Lock">Packed</option>
                          <option value="Shipped via Express">Shipped</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>

                    {/* Items */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                      {ord.items?.map((item, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-secondary)', padding: '6px 12px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem' }}>
                          <img src={item.image} alt="" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
                          <span>{item.name} ({item.weight}) × <strong>{item.quantity}</strong></span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: REVIEWS MODERATION */}
          {activeAdminTab === 'reviews' && (
            <div>
              <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '1.6rem', fontWeight: 900 }}>Review Moderation</h1>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Approve, feature, or remove submitted customer crunch reviews.</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {reviews.map((rev) => (
                  <div key={rev.id} style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '20px', border: '1px solid var(--border-light)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <RatingStars rating={rev.rating} count={null} />
                          <strong>{rev.title}</strong>
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          By {rev.author} ({rev.location}) on {rev.productName}
                        </div>
                      </div>
                      <Badge variant={rev.status === 'Approved' ? 'green' : 'sale'}>{rev.status}</Badge>
                    </div>

                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>{rev.comment}</p>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                      <button onClick={() => updateReviewStatus(rev.id, 'Approved')} className="btn btn-secondary btn-sm" style={{ fontSize: '0.78rem' }}>
                        Approve
                      </button>
                      <button onClick={() => toggleFeatureReview(rev.id)} className="btn btn-gold btn-sm" style={{ fontSize: '0.78rem' }}>
                        {rev.featured ? '★ Featured on Home' : 'Feature on Home'}
                      </button>
                      <button onClick={() => deleteReview(rev.id)} className="btn-icon" style={{ width: '32px', height: '32px', color: '#dc2626' }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: COUPONS */}
          {activeAdminTab === 'coupons' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <h1 style={{ fontSize: '1.6rem', fontWeight: 900 }}>Promo Coupon Engine</h1>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Create discount codes and minimum cart thresholds.</p>
                </div>
                <button onClick={openCouponCreate} className="btn btn-primary btn-sm">
                  <Plus size={16} />
                  <span>Create Coupon</span>
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
                {coupons.map((c) => (
                  <div key={c.id} style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '24px', border: '2px dashed var(--border-medium)', position: 'relative' }}>
                    <div style={{ fontFamily: 'monospace', fontSize: '1.3rem', fontWeight: 900, color: 'var(--accent-gold-dark)', marginBottom: '6px' }}>
                      {c.code}
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '6px' }}>{c.description}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                      Min Cart: ₹{c.minOrderAmount} • Used {c.usedCount} times
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-light)', paddingTop: '12px' }}>
                      <button onClick={() => deleteCoupon(c.id)} className="btn-icon" style={{ width: '32px', height: '32px', color: '#dc2626' }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: BANNERS & HERO EDITOR */}
          {activeAdminTab === 'banners' && (
            <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '32px', border: '1px solid var(--border-light)', maxWidth: '720px' }}>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: '6px' }}>Live Store Banners Editor</h1>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                Update announcement bar text, homepage headline, and promo banners instantly.
              </p>

              <form onSubmit={handleSaveBanners}>
                <div className="form-group">
                  <label className="form-label">Top Announcement Bar Text</label>
                  <input
                    type="text"
                    className="form-input"
                    value={announcementInput}
                    onChange={(e) => setAnnouncementInput(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Hero Headline</label>
                  <input
                    type="text"
                    className="form-input"
                    value={heroHeadingInput}
                    onChange={(e) => setHeroHeadingInput(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Hero Supporting Text</label>
                  <textarea
                    rows={2}
                    className="form-textarea"
                    value={heroSubheadingInput}
                    onChange={(e) => setHeroSubheadingInput(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Hero Product Showcase Image URL</label>
                  <input
                    type="text"
                    className="form-input"
                    value={heroImageInput}
                    onChange={(e) => setHeroImageInput(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Promotional Section Title</label>
                  <input
                    type="text"
                    className="form-input"
                    value={promoTitleInput}
                    onChange={(e) => setPromoTitleInput(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Promotional Subtitle</label>
                  <input
                    type="text"
                    className="form-input"
                    value={promoSubtitleInput}
                    onChange={(e) => setPromoSubtitleInput(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-gold btn-lg" style={{ marginTop: '12px' }}>
                  <span>Save & Publish Changes</span>
                  <Check size={18} />
                </button>
              </form>
            </div>
          )}

          {/* TAB 9: ANALYTICS */}
          {activeAdminTab === 'analytics' && (
            <div>
              <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '1.6rem', fontWeight: 900 }}>Sales Analytics & Growth</h1>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Performance breakdown across product categories and customer retention.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '24px', border: '1px solid var(--border-light)' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px' }}>Top Selling Categories</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { name: 'Potato Chips', share: 44, color: 'var(--accent-gold)' },
                      { name: 'Banana Chips', share: 26, color: '#3b82f6' },
                      { name: 'Combo Tasting Packs', share: 18, color: '#10b981' },
                      { name: 'Spicy & Masala Range', share: 12, color: 'var(--accent-paprika)' }
                    ].map((item) => (
                      <div key={item.name}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
                          <span>{item.name}</span>
                          <span>{item.share}%</span>
                        </div>
                        <div style={{ height: '8px', background: '#edeae2', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${item.share}%`, background: item.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '24px', border: '1px solid var(--border-light)' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px' }}>Customer Retention</h3>
                  <div style={{ fontSize: '2.5rem', fontWeight: 900, fontFamily: 'var(--font-heading)', color: 'var(--accent-green)' }}>
                    68.4%
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    Repeat buyers who reorder within 30 days of their initial tasting flight.
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Product Edit / Create Modal */}
      {showProductModal && (
        <div className="modal-overlay" onClick={() => setShowProductModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px', padding: '32px' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '18px' }}>
              {editingProduct ? 'Edit Chip Flavor' : 'Add New Chip Product'}
            </h2>

            <form onSubmit={handleSaveProduct}>
              <div className="form-group">
                <label className="form-label">Product Name</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Spice Level</label>
                  <select
                    className="form-select"
                    value={pSpice}
                    onChange={(e) => setPSpice(e.target.value)}
                  >
                    <option value="Mild">Mild</option>
                    <option value="Medium">Medium</option>
                    <option value="Fiery">Fiery</option>
                    <option value="Extreme">Extreme</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Flavor Profile Tagline</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Tangy, Smokey & Crunchy"
                  value={pFlavor}
                  onChange={(e) => setPFlavor(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Product Description</label>
                <textarea
                  rows={3}
                  required
                  className="form-textarea"
                  value={pDesc}
                  onChange={(e) => setPDesc(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  value={pImage}
                  onChange={(e) => setPImage(e.target.value)}
                />
              </div>

              {/* Variant Prices */}
              <div style={{ marginBottom: '16px' }}>
                <label className="form-label">Variant Pricing (₹)</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>50g</label>
                    <input type="number" className="form-input" value={pPrice50} onChange={(e) => setPPrice50(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>100g</label>
                    <input type="number" className="form-input" value={pPrice100} onChange={(e) => setPPrice100(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>200g</label>
                    <input type="number" className="form-input" value={pPrice200} onChange={(e) => setPPrice200(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>500g</label>
                    <input type="number" className="form-input" value={pPrice500} onChange={(e) => setPPrice500(e.target.value)} />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Initial Stock Count</label>
                <input
                  type="number"
                  className="form-input"
                  value={pStock}
                  onChange={(e) => setPStock(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button type="button" onClick={() => setShowProductModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Edit / Create Modal */}
      {showCategoryModal && (
        <div className="modal-overlay" onClick={() => setShowCategoryModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px', padding: '32px' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '18px' }}>
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </h2>
            <form onSubmit={handleSaveCategory}>
              <div className="form-group">
                <label className="form-label">Category Name</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  rows={2}
                  className="form-textarea"
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input
                  type="text"
                  className="form-input"
                  value={catImage}
                  onChange={(e) => setCatImage(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                <button type="button" onClick={() => setShowCategoryModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Coupon Modal */}
      {showCouponModal && (
        <div className="modal-overlay" onClick={() => setShowCouponModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '440px', padding: '32px' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '18px' }}>Create Discount Coupon</h2>
            <form onSubmit={handleSaveCoupon}>
              <div className="form-group">
                <label className="form-label">Coupon Code</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder="e.g. CRUNCH15"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  style={{ textTransform: 'uppercase' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">Discount (%)</label>
                  <input
                    type="number"
                    required
                    className="form-input"
                    value={couponDisc}
                    onChange={(e) => setCouponDisc(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Min Cart (₹)</label>
                  <input
                    type="number"
                    required
                    className="form-input"
                    value={couponMin}
                    onChange={(e) => setCouponMin(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="15% OFF on orders above ₹499"
                  value={couponDesc}
                  onChange={(e) => setCouponDesc(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                <button type="button" onClick={() => setShowCouponModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                  Create Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin Responsive CSS */}
      <style>{`
        @media (min-width: 960px) {
          .admin-nav-sidebar { grid-column: span 3 !important; }
          .admin-content-area { grid-column: span 9 !important; }
        }
      `}</style>
    </div>
  );
}
