import React from 'react';
import { useStore } from './context/StoreContext';
import AnnouncementBar from './components/layout/AnnouncementBar';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import SearchModal from './components/common/SearchModal';
import QuickViewModal from './components/common/QuickViewModal';
import AuthModal from './components/common/AuthModal';
import Toast from './components/common/Toast';

// Storefront Pages
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import OffersPage from './pages/OffersPage';
import AboutPage from './pages/AboutPage';
import ProcessPage from './pages/ProcessPage';
import ReviewsPage from './pages/ReviewsPage';
import ContactPage from './pages/ContactPage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import TrackOrderPage from './pages/TrackOrderPage';
import CustomerAccountPage from './pages/CustomerAccountPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  const { currentPath } = useStore();

  // Simple, smooth router based on pathname
  const renderCurrentPage = () => {
    // 1. Admin Suite
    if (currentPath.startsWith('/admin')) {
      return <AdminPage />;
    }

    const basePath = currentPath.split('?')[0];

    // 2. Product Detail: /product/:id
    if (basePath.startsWith('/product/')) {
      const parts = basePath.split('/product/');
      const productId = parts[1];
      return <ProductDetailsPage productId={productId} />;
    }

    // 3. Category: /category/:slug
    if (basePath.startsWith('/category/')) {
      const parts = basePath.split('/category/');
      const slug = parts[1];
      return <CategoryPage slug={slug} />;
    }

    // 4. Order Success: /order-success/:id
    if (basePath.startsWith('/order-success/')) {
      const parts = basePath.split('/order-success/');
      const orderId = parts[1];
      return <OrderSuccessPage orderId={orderId} />;
    }

    // 5. Track Order: /track-order
    if (basePath === '/track-order' || basePath.startsWith('/track-order/')) {
      const parts = basePath.split('/track-order/');
      const queryParams = new URLSearchParams(currentPath.includes('?') ? currentPath.split('?')[1] : '');
      const orderId = parts[1] || queryParams.get('id');
      return <TrackOrderPage initialOrderId={orderId} />;
    }

    // 6. Explicit Standard Routes
    switch (basePath) {
      case '/shop':
        return <ShopPage />;
      case '/offers':
        return <OffersPage />;
      case '/about':
        return <AboutPage />;
      case '/process':
        return <ProcessPage />;
      case '/reviews':
        return <ReviewsPage />;
      case '/contact':
        return <ContactPage />;
      case '/wishlist':
        return <WishlistPage />;
      case '/cart':
        return <CartPage />;
      case '/checkout':
        return <CheckoutPage />;
      case '/account':
        return <CustomerAccountPage />;
      case '/':
        return <HomePage />;
      default:
        return <NotFoundPage />;
    }
  };

  const isAdminRoute = currentPath.startsWith('/admin');

  return (
    <div className="app-root" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Top Global Bars (Hidden in admin view for clean dashboard focus) */}
      {!isAdminRoute && (
        <>
          <AnnouncementBar />
          <Navbar />
        </>
      )}

      {/* Main Page Body */}
      <main style={{ flex: 1 }}>
        {renderCurrentPage()}
      </main>

      {/* Global Footer (Hidden in admin view) */}
      {!isAdminRoute && <Footer />}

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <SearchModal />
      <QuickViewModal />
      <AuthModal />
      <Toast />
    </div>
  );
}
