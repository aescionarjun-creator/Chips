import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_CATEGORIES, 
  INITIAL_COUPONS, 
  INITIAL_REVIEWS, 
  INITIAL_ORDERS, 
  INITIAL_BANNERS 
} from '../data/seedData';
import { playCrunchSound } from '../utils/audio';

const StoreContext = createContext();

export function StoreProvider({ children }) {
  // Navigation State
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const navigate = (path) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentPath(path);
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Products
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('crispcraft_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  useEffect(() => {
    localStorage.setItem('crispcraft_products', JSON.stringify(products));
  }, [products]);

  // Categories
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('crispcraft_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  useEffect(() => {
    localStorage.setItem('crispcraft_categories', JSON.stringify(categories));
  }, [categories]);

  // Cart
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('crispcraft_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('crispcraft_cart', JSON.stringify(cart));
  }, [cart]);

  // Wishlist
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('crispcraft_wishlist');
    return saved ? JSON.parse(saved) : ['prod-001', 'prod-004'];
  });

  useEffect(() => {
    localStorage.setItem('crispcraft_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Coupons
  const [coupons, setCoupons] = useState(() => {
    const saved = localStorage.getItem('crispcraft_coupons');
    return saved ? JSON.parse(saved) : INITIAL_COUPONS;
  });

  useEffect(() => {
    localStorage.setItem('crispcraft_coupons', JSON.stringify(coupons));
  }, [coupons]);

  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Orders
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('crispcraft_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  useEffect(() => {
    localStorage.setItem('crispcraft_orders', JSON.stringify(orders));
  }, [orders]);

  // Reviews
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem('crispcraft_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  useEffect(() => {
    localStorage.setItem('crispcraft_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Banners & Announcement Bar
  const [banners, setBanners] = useState(() => {
    const saved = localStorage.getItem('crispcraft_banners');
    return saved ? JSON.parse(saved) : INITIAL_BANNERS;
  });

  useEffect(() => {
    localStorage.setItem('crispcraft_banners', JSON.stringify(banners));
  }, [banners]);

  // Modals & Drawers
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Toasts
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3800);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart Operations
  const addToCart = (product, weightVariant, quantity = 1) => {
    const variant = product.variants.find((v) => v.weight === weightVariant) || product.variants[0];
    const cartItemId = `${product.id}-${variant.weight}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [
          ...prev,
          {
            cartItemId,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.images[0],
            category: product.category,
            weight: variant.weight,
            price: variant.price,
            originalPrice: variant.originalPrice,
            quantity
          }
        ];
      }
    });

    addToast(`Added ${product.name} (${variant.weight}) to your cart! 🥔`, 'success');
    playCrunchSound();
  };

  const updateCartQuantity = (cartItemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    addToast('Item removed from cart', 'info');
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Cart Calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  
  // Shipping calculation: Free on orders >= 399, else 49
  const shippingThreshold = 399;
  const rawShippingFee = cartSubtotal >= shippingThreshold || cartSubtotal === 0 ? 0 : 49;
  
  // Discount calculation
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = Math.round((cartSubtotal * appliedCoupon.discountValue) / 100);
    } else {
      discountAmount = appliedCoupon.discountValue;
    }
  }

  const shippingFee = appliedCoupon?.code === 'FREESHIP' ? 0 : rawShippingFee;
  const cartFinalTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);

  // Wishlist Operations
  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        addToast('Removed from your wishlist', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        addToast('Added to your wishlist ❤️', 'success');
        return [...prev, productId];
      }
    });
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  // Coupon Operations
  const applyCouponCode = (code) => {
    const trimmed = code.trim().toUpperCase();
    const found = coupons.find((c) => c.code === trimmed && c.active);
    if (!found) {
      addToast('Invalid coupon code', 'error');
      return { success: false, message: 'Invalid or expired coupon code' };
    }
    if (cartSubtotal < found.minOrderAmount) {
      addToast(`Minimum order of ₹${found.minOrderAmount} required for this coupon`, 'error');
      return { success: false, message: `Minimum cart value of ₹${found.minOrderAmount} required.` };
    }
    setAppliedCoupon(found);
    addToast(`Coupon "${found.code}" applied successfully! 🎉`, 'success');
    return { success: true, coupon: found };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('Coupon removed', 'info');
  };

  // Orders Management
  const createOrder = (orderData) => {
    const orderId = 'ORD-' + Math.floor(10000 + Math.random() * 90000);
    const newOrder = {
      id: orderId,
      date: new Date().toISOString(),
      ...orderData,
      status: 'Confirmed',
      trackingSteps: [
        { step: 'Confirmed', time: 'Just now', completed: true },
        { step: 'Processing', time: 'In Queue', completed: false },
        { step: 'Packed in Nitro Lock', time: 'Pending', completed: false },
        { step: 'Shipped via Express', time: 'Pending', completed: false },
        { step: 'Out for Delivery', time: 'Pending', completed: false },
        { step: 'Delivered', time: 'Pending', completed: false }
      ]
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          const stepNames = ['Confirmed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
          const targetIndex = stepNames.findIndex((s) => newStatus.toLowerCase().includes(s.toLowerCase()));
          
          const updatedSteps = (ord.trackingSteps || []).map((step, idx) => ({
            ...step,
            completed: idx <= (targetIndex >= 0 ? targetIndex : 0),
            time: idx <= targetIndex ? 'Completed' : 'Pending'
          }));

          return {
            ...ord,
            status: newStatus,
            trackingSteps: updatedSteps.length ? updatedSteps : ord.trackingSteps
          };
        }
        return ord;
      })
    );
    addToast(`Order ${orderId} updated to ${newStatus}`, 'success');
  };

  // Reviews Management
  const addReview = (reviewData) => {
    const newReview = {
      id: 'rev-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      verified: true,
      helpfulVotes: 0,
      status: 'Approved',
      featured: false,
      ...reviewData
    };
    setReviews((prev) => [newReview, ...prev]);
    addToast('Thank you! Your crunch review has been submitted.', 'success');
  };

  const updateReviewStatus = (reviewId, status) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, status } : r))
    );
    addToast(`Review marked as ${status}`, 'info');
  };

  const toggleFeatureReview = (reviewId) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, featured: !r.featured } : r))
    );
  };

  const deleteReview = (reviewId) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    addToast('Review deleted', 'info');
  };

  // Product Admin Operations
  const saveProduct = (product) => {
    if (product.id) {
      setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
      addToast('Product updated successfully!', 'success');
    } else {
      const newProduct = {
        ...product,
        id: 'prod-' + Date.now(),
        slug: product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        rating: 5.0,
        reviewCount: 0,
        status: 'Active'
      };
      setProducts((prev) => [newProduct, ...prev]);
      addToast('New product created!', 'success');
    }
  };

  const deleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    addToast('Product removed from catalog', 'info');
  };

  const restockProduct = (productId, amount) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: (p.stock || 0) + amount } : p))
    );
    addToast(`Added +${amount} units to stock`, 'success');
  };

  // Category Admin Operations
  const saveCategory = (category) => {
    if (category.id) {
      setCategories((prev) => prev.map((c) => (c.id === category.id ? category : c)));
      addToast('Category updated!', 'success');
    } else {
      const newCat = {
        ...category,
        id: 'cat-' + Date.now(),
        slug: category.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        itemCount: 0
      };
      setCategories((prev) => [...prev, newCat]);
      addToast('Category created!', 'success');
    }
  };

  const deleteCategory = (catId) => {
    setCategories((prev) => prev.filter((c) => c.id !== catId));
    addToast('Category removed', 'info');
  };

  // Coupon Admin Operations
  const saveCoupon = (coupon) => {
    if (coupon.id) {
      setCoupons((prev) => prev.map((c) => (c.id === coupon.id ? coupon : c)));
      addToast('Coupon updated!', 'success');
    } else {
      const newC = {
        ...coupon,
        id: 'coup-' + Date.now(),
        usedCount: 0,
        active: true
      };
      setCoupons((prev) => [newC, ...prev]);
      addToast('Coupon created!', 'success');
    }
  };

  const deleteCoupon = (couponId) => {
    setCoupons((prev) => prev.filter((c) => c.id !== couponId));
    addToast('Coupon deleted', 'info');
  };

  return (
    <StoreContext.Provider
      value={{
        currentPath,
        navigate,
        products,
        categories,
        cart,
        cartCount,
        cartSubtotal,
        shippingFee,
        shippingThreshold,
        discountAmount,
        cartFinalTotal,
        appliedCoupon,
        wishlist,
        coupons,
        orders,
        reviews,
        banners,
        toasts,
        isCartDrawerOpen,
        isSearchOpen,
        quickViewProduct,
        setIsCartDrawerOpen,
        setIsSearchOpen,
        setQuickViewProduct,
        addToast,
        removeToast,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyCouponCode,
        removeCoupon,
        createOrder,
        updateOrderStatus,
        addReview,
        updateReviewStatus,
        toggleFeatureReview,
        deleteReview,
        saveProduct,
        deleteProduct,
        restockProduct,
        saveCategory,
        deleteCategory,
        saveCoupon,
        deleteCoupon,
        setBanners
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
}
