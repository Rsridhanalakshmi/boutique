import React, { useState, useEffect } from 'react';
import Storefront from './Storefront';
import AdminDashboard from './AdminDashboard';
import CustomerDashboard from './CustomerDashboard';
import DesignerDashboard from './DesignerDashboard';
import { INITIAL_PRODUCTS } from './mockData';

export default function App() {
  const [currentView, setCurrentView] = useState('storefront'); // 'storefront' | 'admin' | 'customer' | 'designer'
  
  // Database States
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('gdi_boutique_products');
    let parsed = saved ? JSON.parse(saved) : null;
    if (parsed && parsed.length !== INITIAL_PRODUCTS.length) {
      parsed = null;
    }
    const baseProducts = parsed ? parsed : INITIAL_PRODUCTS;
    return baseProducts.map(p => ({
      ...p,
      reviews: p.reviews || [
        { id: 1, author: 'Sita R.', rating: 5, comment: 'Gorgeous fabric and perfect stitching! Will buy again.', date: new Date().toISOString() }
      ]
    }));
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('gdi_boutique_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [pendingProducts, setPendingProducts] = useState(() => {
    const saved = localStorage.getItem('gdi_boutique_pending_products');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('gdi_boutique_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('gdi_boutique_customers');
    // Seed default customer
    return saved ? JSON.parse(saved) : [
      { name: 'GDI Patron', email: 'customer@gdi.com', password: '123' }
    ];
  });

  // Current session states
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('gdi_boutique_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('gdi_boutique_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('gdi_boutique_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('gdi_boutique_pending_products', JSON.stringify(pendingProducts));
  }, [pendingProducts]);

  useEffect(() => {
    localStorage.setItem('gdi_boutique_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('gdi_boutique_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('gdi_boutique_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('gdi_boutique_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('gdi_boutique_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('gdi_boutique_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Catalog modification actions
  const handleAddProduct = (newProduct) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  const handleDeleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  // Designer Portal Moderation Callbacks
  const handleSubmitForApproval = (newDesign) => {
    setPendingProducts(prev => [newDesign, ...prev]);
  };

  const handleApproveProduct = (productId) => {
    const approvedItem = pendingProducts.find(p => p.id === productId);
    if (approvedItem) {
      const liveItem = { ...approvedItem, status: 'approved' };
      setProducts(prev => [liveItem, ...prev]);
      setPendingProducts(prev => prev.filter(p => p.id !== productId));
    }
  };

  const handleRejectProduct = (productId) => {
    setPendingProducts(prev => prev.filter(p => p.id !== productId));
  };

  const handleUpdateProductStock = (productId, size, qtyToAdd) => {
    setProducts(prevProducts =>
      prevProducts.map(p => {
        if (p.id === productId) {
          const currentStock = p.sizesStock ? p.sizesStock[size] : 10;
          return {
            ...p,
            sizesStock: {
              ...p.sizesStock,
              [size]: currentStock + qtyToAdd
            }
          };
        }
        return p;
      })
    );
  };

  // Auth actions
  const handleLogin = (email, password) => {
    const user = customers.find(c => c.email.toLowerCase() === email.toLowerCase() && c.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const handleRegister = (newCust) => {
    setCustomers(prev => [...prev, newCust]);
    setCurrentUser(newCust);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCart([]);
  };

  const handleToggleWishlist = (productId) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      }
      return [...prev, productId];
    });
  };

  const handleAddReview = (productId, rating, comment) => {
    if (!currentUser) return;
    setProducts(prevProducts =>
      prevProducts.map(p => {
        if (p.id === productId) {
          const currentReviews = p.reviews || [];
          return {
            ...p,
            reviews: [
              ...currentReviews,
              {
                id: Date.now(),
                author: currentUser.name,
                rating: Number(rating) || 5,
                comment,
                date: new Date().toISOString()
              }
            ]
          };
        }
        return p;
      })
    );
  };

  const handleDeleteReview = (productId, reviewId) => {
    setProducts(prevProducts =>
      prevProducts.map(p => {
        if (p.id === productId) {
          return {
            ...p,
            reviews: (p.reviews || []).filter(r => r.id !== reviewId)
          };
        }
        return p;
      })
    );
  };

  // Cart operations
  const handleAddToCart = (product) => {
    setCart(prevCart => {
      const selectedSize = product.category.toLowerCase() === 'saree' ? 'Free Size' : (product.selectedSize || 'M');
      const existing = prevCart.find(item => item.id === product.id && (item.selectedSize || 'M') === selectedSize);
      if (existing) {
        return prevCart.map(item =>
          (item.id === product.id && (item.selectedSize || 'M') === selectedSize) ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, selectedSize, quantity: 1 }];
    });
  };

  const handleUpdateCartQty = (productId, change, selectedSize = 'M') => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === productId && (item.selectedSize || 'M') === selectedSize) {
          const newQty = item.quantity + change;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const handleCheckout = (discountRate = 0, shippingDetails = null) => {
    if (!currentUser) {
      setCurrentView('customer');
      alert("Please sign in or register to place your order!");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    // Check if the user has already used the coupon code in previous orders
    if (discountRate === 0.15) {
      const alreadyUsed = orders.some(o => o.customerEmail === currentUser.email && o.discountApplied);
      if (alreadyUsed) {
        alert("You have already used your first-time discount code! Checkout will continue at regular price.");
        discountRate = 0;
      }
    }

    // Subtract purchased quantities from size-specific stock counts
    setProducts(prevProducts => {
      return prevProducts.map(p => {
        const cartItemsForProduct = cart.filter(item => item.id === p.id);
        if (cartItemsForProduct.length > 0) {
          const updatedSizesStock = { ...p.sizesStock };
          cartItemsForProduct.forEach(item => {
            const size = p.category.toLowerCase() === 'saree' ? 'Free Size' : (item.selectedSize || 'M');
            const currentStock = updatedSizesStock[size] || 10;
            updatedSizesStock[size] = Math.max(0, currentStock - item.quantity);
          });
          return { ...p, sizesStock: updatedSizesStock };
        }
        return p;
      });
    });

    const subTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = subTotal * discountRate;
    const shippingFee = shippingDetails?.shippingFee || 0;
    const finalTotal = subTotal - discount + shippingFee;

    const newOrder = {
      id: Date.now(),
      customerEmail: currentUser.email,
      date: new Date().toISOString(),
      items: cart,
      total: finalTotal,
      discountApplied: discountRate > 0,
      status: 'processing', // processing | shipped | delivered
      shippingDetails
    };

    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setCurrentView('customer');
    alert("Thank you! Your order was placed successfully.");
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o)
    );
  };

  return (
    <>
      {currentView === 'storefront' && (
        <Storefront 
          products={products} 
          currentUser={currentUser}
          cart={cart}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onAddReview={handleAddReview}
          onAddToCart={handleAddToCart}
          onUpdateCartQty={handleUpdateCartQty}
          onCheckout={handleCheckout}
          onNavigateToAdmin={() => setCurrentView('admin')} 
          onNavigateToCustomer={() => setCurrentView('customer')}
          onNavigateToDesigner={() => setCurrentView('designer')}
        />
      )}

      {currentView === 'customer' && (
        <CustomerDashboard
          currentUser={currentUser}
          orders={orders}
          onLogin={handleLogin}
          onRegister={handleRegister}
          onLogout={handleLogout}
          onNavigateHome={() => setCurrentView('storefront')}
        />
      )}

      {currentView === 'admin' && (
        <AdminDashboard 
          products={products} 
          orders={orders}
          pendingProducts={pendingProducts}
          onApproveProduct={handleApproveProduct}
          onRejectProduct={handleRejectProduct}
          onAddProduct={handleAddProduct} 
          onDeleteProduct={handleDeleteProduct} 
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onUpdateProductStock={handleUpdateProductStock}
          onDeleteReview={handleDeleteReview}
          onNavigateHome={() => setCurrentView('storefront')} 
        />
      )}

      {currentView === 'designer' && (
        <DesignerDashboard
          pendingProducts={pendingProducts}
          approvedProducts={products.filter(p => p.designerId === 'designer_gdi')}
          onSubmitForApproval={handleSubmitForApproval}
          onNavigateHome={() => setCurrentView('storefront')}
        />
      )}
    </>
  );
}
