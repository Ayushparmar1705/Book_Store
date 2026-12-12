import React, { createContext, useContext, useState, useEffect } from 'react';

const SellerAuthContext = createContext(null);

export function SellerAuthProvider({ children }) {
  const [seller, setSeller] = useState(() => {
    try {
      const stored = localStorage.getItem('seller_user');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });

  const [sellerToken, setSellerToken] = useState(() => {
    return localStorage.getItem('seller_token') || null;
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Validate stored token/user
    const storedToken = localStorage.getItem('seller_token');
    const storedUser = localStorage.getItem('seller_user');
    if (storedToken && storedUser) {
      try {
        setSeller(JSON.parse(storedUser));
        setSellerToken(storedToken);
      } catch (e) {
        localStorage.removeItem('seller_user');
        localStorage.removeItem('seller_token');
        setSeller(null);
        setSellerToken(null);
      }
    }
    setLoading(false);
  }, []);

  const loginSeller = (sellerData, token) => {
    setSeller(sellerData);
    setSellerToken(token);
    localStorage.setItem('seller_user', JSON.stringify(sellerData));
    localStorage.setItem('seller_token', token);
  };

  const logoutSeller = () => {
    setSeller(null);
    setSellerToken(null);
    localStorage.removeItem('seller_user');
    localStorage.removeItem('seller_token');
  };

  const updateSeller = (updatedFields) => {
    setSeller((prev) => {
      const merged = { ...prev, ...updatedFields };
      localStorage.setItem('seller_user', JSON.stringify(merged));
      return merged;
    });
  };

  const isSellerAuthenticated = !!seller && !!sellerToken;

  return (
    <SellerAuthContext.Provider
      value={{
        seller,
        sellerToken,
        isSellerAuthenticated,
        loading,
        loginSeller,
        logoutSeller,
        updateSeller
      }}
    >
      {children}
    </SellerAuthContext.Provider>
  );
}

export function useSellerAuth() {
  const context = useContext(SellerAuthContext);
  if (!context) {
    return {
      seller: null,
      sellerToken: null,
      isSellerAuthenticated: false,
      loading: false,
      loginSeller: () => {},
      logoutSeller: () => {},
      updateSeller: () => {}
    };
  }
  return context;
}

