import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const DEMO_USER = {
  id: 'usr-101',
  name: 'Aditya Verma',
  email: 'aditya.verma@example.com',
  phone: '+91 98765 43210',
  role: 'customer',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
  addresses: [
    {
      id: 'addr-1',
      name: 'Aditya Verma',
      phone: '+91 98765 43210',
      street: 'Flat 402, Green Palms, 12th Main, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
      isDefault: true
    },
    {
      id: 'addr-2',
      name: 'Aditya Verma (Office)',
      phone: '+91 98765 43210',
      street: 'Crisp Hub, 4th Floor, RMZ Infinity, Old Madras Rd',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560016',
      isDefault: false
    }
  ]
};

const DEMO_ADMIN = {
  id: 'admin-01',
  name: 'Chef Rajat (Head of Operations)',
  email: 'admin@crispcraft.com',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80'
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('crispcraft_user');
    return saved ? JSON.parse(saved) : DEMO_USER;
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    const saved = localStorage.getItem('crispcraft_admin_auth');
    return saved === 'true';
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login'); // 'login' | 'register' | 'forgot'

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('crispcraft_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('crispcraft_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('crispcraft_admin_auth', String(isAdminAuthenticated));
  }, [isAdminAuthenticated]);

  const login = (email, password) => {
    if (email.toLowerCase().includes('admin') || email.toLowerCase() === 'admin@crispcraft.com') {
      setCurrentUser(DEMO_ADMIN);
      setIsAdminAuthenticated(true);
      return { success: true, user: DEMO_ADMIN, role: 'admin' };
    }
    const user = {
      ...DEMO_USER,
      email,
      name: email.split('@')[0].replace('.', ' ').replace(/(^\w|\s\w)/g, (m) => m.toUpperCase())
    };
    setCurrentUser(user);
    setIsAdminAuthenticated(false);
    return { success: true, user, role: 'customer' };
  };

  const register = (name, email, phone, password) => {
    const newUser = {
      id: 'usr-' + Date.now(),
      name,
      email,
      phone,
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      addresses: []
    };
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAdminAuthenticated(false);
  };

  const adminLogin = (password) => {
    // Demo admin pass check
    if (password === 'admin123' || password === 'admin' || password === '') {
      setCurrentUser(DEMO_ADMIN);
      setIsAdminAuthenticated(true);
      return { success: true };
    }
    return { success: false, message: 'Invalid admin credentials' };
  };

  const addAddress = (address) => {
    if (!currentUser) return;
    const newAddr = {
      id: 'addr-' + Date.now(),
      isDefault: currentUser.addresses?.length === 0,
      ...address
    };
    const updated = {
      ...currentUser,
      addresses: [...(currentUser.addresses || []), newAddr]
    };
    setCurrentUser(updated);
  };

  const removeAddress = (addressId) => {
    if (!currentUser) return;
    const updated = {
      ...currentUser,
      addresses: (currentUser.addresses || []).filter((a) => a.id !== addressId)
    };
    setCurrentUser(updated);
  };

  const updateProfile = (profileData) => {
    if (!currentUser) return;
    const updated = {
      ...currentUser,
      ...profileData
    };
    setCurrentUser(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAdminAuthenticated,
        isAuthModalOpen,
        authModalMode,
        setIsAuthModalOpen,
        setAuthModalMode,
        login,
        register,
        logout,
        adminLogin,
        addAddress,
        removeAddress,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
