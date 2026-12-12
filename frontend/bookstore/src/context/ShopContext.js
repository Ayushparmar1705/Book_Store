import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState(null);
  const [cartLoading, setCartLoading] = useState(false);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Fetch cart from backend or localStorage
  const fetchCart = useCallback(async () => {
    if (user?.id) {
      setCartLoading(true);
      try {
        const res = await fetch(`http://localhost:8080/users-cart/${user.id}`);
        if (res.ok) {
          const data = await res.json();
          setCart(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error("Error fetching cart:", err);
      } finally {
        setCartLoading(false);
      }
    } else {
      // Guest cart in localStorage
      const guestCart = localStorage.getItem('guest_cart');
      if (guestCart) {
        try {
          setCart(JSON.parse(guestCart));
        } catch (e) {
          setCart([]);
        }
      } else {
        setCart([]);
      }
    }
  }, [user]);

  // Fetch wishlist
  const fetchWishlist = useCallback(async () => {
    if (user?.id) {
      try {
        const res = await fetch(`http://localhost:8080/wishlist/${user.id}`);
        if (res.ok) {
          const data = await res.json();
          setWishlist(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error("Error fetching wishlist:", err);
      }
    } else {
      const guestWishlist = localStorage.getItem('guest_wishlist');
      if (guestWishlist) {
        try {
          setWishlist(JSON.parse(guestWishlist));
        } catch (e) {
          setWishlist([]);
        }
      } else {
        setWishlist([]);
      }
    }
  }, [user]);

  useEffect(() => {
    fetchCart();
    fetchWishlist();
  }, [fetchCart, fetchWishlist]);

  // Add to Cart
  const addToCart = async (book, quantity = 1) => {
    const qty = parseInt(quantity) || 1;
    const unitPrice = parseFloat(book.price);
    const bookImage = book.image || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80';

    if (user?.id) {
      try {
        const res = await fetch('http://localhost:8080/addcart', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: user.id,
            book_id: book.id,
            name: book.name,
            price: unitPrice,
            quantity: qty,
            image: bookImage,
            total: unitPrice * qty
          })
        });

        if (res.ok) {
          showToast(`"${book.name}" added to your cart!`);
          fetchCart();
        } else {
          showToast("Failed to add to cart", "error");
        }
      } catch (err) {
        showToast("Error adding to cart", "error");
      }
    } else {
      // Guest cart
      const existingIndex = cart.findIndex(item => item.book_id === book.id || item.name === book.name);
      let newCart;
      if (existingIndex > -1) {
        newCart = [...cart];
        newCart[existingIndex].quantity += qty;
        newCart[existingIndex].total = newCart[existingIndex].quantity * unitPrice;
      } else {
        newCart = [
          ...cart,
          {
            cid: Date.now(),
            book_id: book.id,
            name: book.name,
            price: unitPrice,
            quantity: qty,
            image: bookImage,
            total: unitPrice * qty
          }
        ];
      }
      setCart(newCart);
      localStorage.setItem('guest_cart', JSON.stringify(newCart));
      showToast(`"${book.name}" added to cart!`);
    }
  };

  // Update Cart Item Quantity
  const updateQuantity = async (cid, book_id, newQty, price) => {
    if (newQty <= 0) {
      removeFromCart(cid, book_id);
      return;
    }

    if (user?.id) {
      try {
        const res = await fetch('http://localhost:8080/update-cart', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cid: cid,
            decoded_token: user.id,
            price: price,
            quantity: newQty
          })
        });
        if (res.ok) {
          fetchCart();
        }
      } catch (err) {
        console.error("Update cart error:", err);
      }
    } else {
      const updated = cart.map(item => {
        if (item.cid === cid) {
          return { ...item, quantity: newQty, total: newQty * item.price };
        }
        return item;
      });
      setCart(updated);
      localStorage.setItem('guest_cart', JSON.stringify(updated));
    }
  };

  // Remove from Cart
  const removeFromCart = async (cid, book_id) => {
    if (user?.id) {
      try {
        const res = await fetch(`http://localhost:8080/users-deletecart/${user.id}/${cid}`, {
          method: 'DELETE'
        });
        if (res.ok) {
          showToast("Item removed from cart");
          fetchCart();
        }
      } catch (err) {
        showToast("Error removing item", "error");
      }
    } else {
      const filtered = cart.filter(item => item.cid !== cid);
      setCart(filtered);
      localStorage.setItem('guest_cart', JSON.stringify(filtered));
      showToast("Item removed from cart");
    }
  };

  // Clear Cart
  const clearCart = async () => {
    if (user?.id) {
      try {
        await fetch(`http://localhost:8080/clear-cart/${user.id}`, { method: 'DELETE' });
        setCart([]);
      } catch (err) {
        console.error("Clear cart error:", err);
      }
    } else {
      setCart([]);
      localStorage.removeItem('guest_cart');
    }
  };

  // Wishlist Toggle
  const toggleWishlist = async (book) => {
    const isAlreadyInWishlist = wishlist.some(item => item.book_id === book.id || item.id === book.id);

    if (user?.id) {
      try {
        const res = await fetch('http://localhost:8080/wishlist/toggle', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ uid: user.id, book_id: book.id })
        });
        const data = await res.json();
        if (res.ok) {
          showToast(data.message || (data.inWishlist ? "Added to wishlist" : "Removed from wishlist"));
          fetchWishlist();
        }
      } catch (err) {
        showToast("Error updating wishlist", "error");
      }
    } else {
      let newWishlist;
      if (isAlreadyInWishlist) {
        newWishlist = wishlist.filter(item => (item.book_id || item.id) !== book.id);
        showToast("Removed from wishlist");
      } else {
        newWishlist = [...wishlist, { ...book, book_id: book.id }];
        showToast("Added to wishlist!");
      }
      setWishlist(newWishlist);
      localStorage.setItem('guest_wishlist', JSON.stringify(newWishlist));
    }
  };

  const isInWishlist = (bookId) => {
    return wishlist.some(item => item.book_id === bookId || item.id === bookId);
  };

  // Summary calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + (parseFloat(item.price) * parseInt(item.quantity || 1)), 0);
  const cartCount = cart.reduce((acc, item) => acc + parseInt(item.quantity || 1), 0);
  const wishlistCount = wishlist.length;

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        wishlistCount,
        cartSubtotal,
        cartLoading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isInWishlist,
        fetchCart,
        fetchWishlist,
        showToast
      }}
    >
      {children}
      {/* Toast Notification Notification Popup */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl border border-slate-700 animate-bounce text-sm font-medium">
          <span className={`w-2.5 h-2.5 rounded-full ${toast.type === 'error' ? 'bg-red-500' : 'bg-emerald-400'}`}></span>
          {toast.message}
        </div>
      )}
    </ShopContext.Provider>
  );
};

const defaultShop = {
  cart: [],
  wishlist: [],
  cartCount: 0,
  wishlistCount: 0,
  cartSubtotal: 0,
  cartLoading: false,
  addToCart: () => {},
  updateQuantity: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
  toggleWishlist: () => {},
  isInWishlist: () => false,
  fetchCart: () => {},
  fetchWishlist: () => {},
  showToast: () => {}
};

export const useShop = () => useContext(ShopContext) || defaultShop;
