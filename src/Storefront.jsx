import React, { useState } from 'react';
import { Eye, Shield, ShoppingBag, Filter, User, ShoppingCart, Plus, Minus, Trash2, Palette, CreditCard, Smartphone, Building, Truck, Check } from 'lucide-react';

export default function Storefront({ 
  products, 
  currentUser, 
  cart, 
  wishlist = [],
  onToggleWishlist,
  onAddReview,
  onAddToCart, 
  onUpdateCartQty, 
  onCheckout, 
  onNavigateToAdmin, 
  onNavigateToCustomer,
  onNavigateToDesigner
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('M'); // default selected size for quick view modal
  const [cardSizes, setCardSizes] = useState({}); // { [productId]: size }

  // Promo Code States
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'upi' | 'netbanking' | 'cod'
  const [upiProvider, setUpiProvider] = useState('gpay'); // 'gpay' | 'phonepe' | 'paytm' | 'custom'
  const [selectedBank, setSelectedBank] = useState('sbi'); // 'sbi' | 'hdfc' | 'icici' | 'axis'

  // Checkout Shipping & Delivery Details
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [deliveryOption, setDeliveryOption] = useState('standard'); // 'standard' | 'express' | 'pickup'
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [customizationNotes, setCustomizationNotes] = useState('');
  const [necklineStyle, setNecklineStyle] = useState('Round Neck');
  const [sleeveStyle, setSleeveStyle] = useState('Half Sleeves');
  const [bustSize, setBustSize] = useState('');
  const [waistSize, setWaistSize] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [isGift, setIsGift] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');

  React.useEffect(() => {
    if (currentUser) {
      setFullName(prev => prev || currentUser.name);
    }
  }, [currentUser]);

  const getProductCardSize = (productId) => {
    return cardSizes[productId] || 'M';
  };

  const categories = ['All', 'Saree', 'Kurti', 'Churidhar', 'Lehenga', 'Western Wear', 'Gown'];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const isBulk = cartItemCount >= 50;
  const finalDiscountRate = isBulk ? 0.20 : (promoApplied ? 0.15 : 0);
  const discountValue = cartTotal * finalDiscountRate;
  const checkoutTotal = cartTotal - discountValue;

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'GDINEW') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid coupon code.');
      setPromoApplied(false);
    }
  };

  const renderProductCard = (product) => {
    const isSaree = product.category.toLowerCase() === 'saree';
    const currentCardSize = isSaree ? 'Free Size' : getProductCardSize(product.id);
    const currentStock = product.sizesStock ? (product.sizesStock[currentCardSize] !== undefined ? product.sizesStock[currentCardSize] : 10) : 10;
    const isOutOfStock = currentStock <= 0;

    return (
      <div key={product.id} className="product-card">
        <div className="product-image-container" style={{ position: 'relative' }}>
          <span className="product-category-badge">{product.category}</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: 'white',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
              zIndex: 10
            }}
            title={wishlist.includes(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <span style={{ 
              color: wishlist.includes(product.id) ? '#d9534f' : '#ccc', 
              fontSize: '1.1rem',
              lineHeight: 1,
              transition: 'color 0.2s ease'
            }}>
              {wishlist.includes(product.id) ? '❤️' : '🤍'}
            </span>
          </button>
          <img 
            src={product.image} 
            alt={product.title} 
            className="product-image"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80";
            }}
          />
        </div>
        <div className="product-info">
          <h3 className="product-title">{product.title}</h3>
          <p className="product-desc">{product.description}</p>
          
          {/* Size Selector directly on card */}
          <div style={{ margin: '0.75rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Size:</span>
            {isSaree ? (
              <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 'bold', background: 'var(--bg-secondary)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                Free Size
              </span>
            ) : (
              <div style={{ display: 'flex', gap: '0.25rem' }}>
                {['S', 'M', 'L', 'XL'].map(size => {
                  const stock = product.sizesStock ? product.sizesStock[size] : 10;
                  const isSizeOutOfStock = stock <= 0;
                  const isSelected = currentCardSize === size;
                  return (
                    <button
                      key={size}
                      disabled={isSizeOutOfStock}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCardSizes(prev => ({ ...prev, [product.id]: size }));
                      }}
                      style={{
                        padding: '0.25rem 0.5rem',
                        fontSize: '0.75rem',
                        border: '1px solid',
                        borderColor: isSelected ? 'var(--text-primary)' : 'var(--border-color)',
                        background: isSelected ? 'var(--text-primary)' : 'white',
                        color: isSelected ? 'white' : 'var(--text-primary)',
                        borderRadius: '4px',
                        cursor: isSizeOutOfStock ? 'not-allowed' : 'pointer',
                        opacity: isSizeOutOfStock ? 0.4 : 1,
                      }}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="product-footer">
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="product-price">₹{Number(product.price).toLocaleString('en-IN')}</span>
              <span style={{ fontSize: '0.75rem', color: isOutOfStock ? '#d9534f' : 'var(--text-secondary)', marginTop: '0.15rem' }}>
                {isOutOfStock ? 'Out of stock' : `Stock: ${currentStock}`}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                 className="btn-secondary"
                 style={{ padding: '0.5rem 0.8rem' }}
                 onClick={() => {
                   setSelectedProduct(product);
                   setSelectedSize(isSaree ? 'Free Size' : currentCardSize);
                 }}
                 title="Quick View"
              >
                <Eye size={16} />
              </button>
              <button 
                className="btn-primary"
                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                disabled={isOutOfStock}
                onClick={() => onAddToCart({ ...product, selectedSize: currentCardSize })}
              >
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const discount = promoApplied ? cartTotal * 0.15 : 0;
  const finalTotal = cartTotal - discount;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Header Banner */}
      <header className="premium-header">
        <div className="header-container">
          <a href="#" className="brand-title" onClick={() => setSelectedCategory('All')}>
            <ShoppingBag size={28} className="text-primary" />
            GDI<span>Boutique</span>
          </a>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            {/* Customer Session Dashboard Trigger */}
            <button 
              className="btn-secondary"
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', border: 'none', background: 'none', padding: '0.5rem 0.8rem' }}
              onClick={onNavigateToCustomer}
            >
              <User size={20} style={{ color: 'var(--text-primary)' }} />
              <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>
                {currentUser ? `Hi, ${currentUser.name.split(' ')[0]}` : 'Login'}
              </span>
            </button>

            {/* Shopping Cart Drawer Trigger */}
            <button 
              className="btn-secondary" 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.4rem', 
                padding: '0.6rem 1rem', 
                fontSize: '0.9rem', 
                position: 'relative' 
              }}
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart size={18} />
              Shopping Bag
              {cartItemCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: 'var(--accent-gold)',
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                }}>
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Wishlist Trigger Button */}
            <button 
              className="btn-secondary" 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.4rem', 
                padding: '0.6rem 1rem', 
                fontSize: '0.9rem', 
                position: 'relative' 
              }}
              onClick={() => setIsWishlistOpen(true)}
            >
              <span style={{ color: '#d9534f' }}>❤️</span>
              Wishlist
              {wishlist.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: '#d9534f',
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                }}>
                  {wishlist.length}
                </span>
              )}
            </button>

            <button 
              className="btn-secondary" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem', fontSize: '0.9rem' }}
              onClick={onNavigateToAdmin}
            >
              <Shield size={16} />
              Admin
            </button>

            <button 
              className="btn-secondary" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem', fontSize: '0.9rem' }}
              onClick={onNavigateToDesigner}
            >
              <Palette size={16} />
              Artisan Lounge
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner Section */}
      <section style={{
        textAlign: 'center',
        padding: '5rem 2rem 3rem 2rem',
        background: 'radial-gradient(circle at center, var(--accent-gold-light) 0%, var(--bg-primary) 70%)',
        borderBottom: '1px solid rgba(197, 168, 128, 0.1)'
      }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
          Exquisite Girls' & Women's Fashion
        </h1>
        <p style={{ 
          fontSize: '1.2rem', 
          color: 'var(--text-secondary)', 
          maxWidth: '600px', 
          margin: '0 auto 2rem auto',
          fontWeight: '300'
        }}>
          Handpicked luxury Sarees, designer Kurtis, elegant Churidhar suits, bridal Lehengas, modern Western wear, and premium Gowns.
        </p>
      </section>

      {/* Category Dropdown Filter Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '0.8rem',
        margin: '2.5rem 0'
      }}>
        <Filter size={18} style={{ color: 'var(--accent-gold)' }} />
        <span style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-secondary)' }}>Explore Categories:</span>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: '0.8rem 2.5rem 0.8rem 1.2rem',
            fontSize: '1rem',
            fontFamily: 'inherit',
            fontWeight: '500',
            color: 'var(--text-primary)',
            background: 'white',
            border: '1px solid var(--accent-gold)',
            borderRadius: '8px',
            cursor: 'pointer',
            outline: 'none',
            appearance: 'auto',
            transition: 'var(--transition-smooth)'
          }}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat === 'All' ? 'Show All Collections' : cat}
            </option>
          ))}
        </select>
      </div>

      {/* Products Grid */}
      <main style={{ flexGrow: 1 }}>
        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-secondary)' }}>
            <h3>No products found in this category.</h3>
            <p>Admin can add new items in the admin panel.</p>
          </div>
        ) : selectedCategory === 'All' ? (
          categories.filter(cat => cat !== 'All').map(cat => {
            const categoryProducts = products.filter(p => p.category.toLowerCase() === cat.toLowerCase());
            if (categoryProducts.length === 0) return null;
            return (
              <div key={cat} style={{ marginBottom: '4rem', padding: '0 2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <h2 style={{ 
                    fontSize: '2rem', 
                    borderBottom: '2px solid var(--accent-gold)', 
                    paddingBottom: '0.5rem', 
                    color: 'var(--text-primary)',
                    display: 'inline-block'
                  }}>
                    {cat}s Collection
                  </h2>
                </div>
                <div className="product-grid">
                  {categoryProducts.map(product => renderProductCard(product))}
                </div>
              </div>
            );
          })
        ) : (
          <div className="product-grid" style={{ padding: '0 2rem' }}>
            {filteredProducts.map(product => renderProductCard(product))}
          </div>
        )}
      </main>

      {/* Sliding Side Cart Drawer */}
      {isCartOpen && (
        <div 
          className="modal-overlay" 
          onClick={() => setIsCartOpen(false)}
          style={{ justifyContent: 'flex-end', padding: 0 }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '450px',
              height: '100vh',
              background: 'var(--bg-primary)',
              boxShadow: '-10px 0 30px rgba(0,0,0,0.15)',
              display: 'flex',
              flexDirection: 'column',
              borderLeft: '1px solid var(--border-color)',
              animation: 'slideIn 0.3s ease'
            }}
          >
            <style>{`
              @keyframes slideIn {
                from { transform: translateX(100%); }
                to { transform: translateX(0); }
              }
            `}</style>

            {/* Cart Header */}
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.4rem' }}>Shopping Bag ({cartItemCount})</h3>
              <button 
                onClick={() => setIsCartOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            {/* Cart Items List */}
            <div style={{ flexGrow: 1, overflowY: 'auto', padding: '1.5rem' }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', marginTop: '5rem', color: 'var(--text-secondary)' }}>
                  <ShoppingCart size={48} style={{ color: 'var(--accent-gold)', marginBottom: '1rem' }} />
                  <p>Your shopping bag is empty.</p>
                </div>
              ) : (
                cart.map(item => (
                  <div 
                    key={`${item.id}-${item.selectedSize}`} 
                    style={{ 
                      display: 'flex', 
                      gap: '1rem', 
                      paddingBottom: '1.25rem', 
                      marginBottom: '1.25rem', 
                      borderBottom: '1px solid rgba(197,168,128,0.1)' 
                    }}
                  >
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      style={{ width: '70px', height: '90px', objectFit: 'cover', borderRadius: '6px' }} 
                    />
                    <div style={{ flexGrow: 1 }}>
                      <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem' }}>{item.title}</h4>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                        Size: <span style={{ fontWeight: 'bold' }}>{item.selectedSize || 'M'}</span>
                      </div>
                      <div style={{ color: 'var(--accent-gold)', fontWeight: 'bold', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                        ₹{Number(item.price).toLocaleString('en-IN')}
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', justifySelf: 'start', gap: '0.75rem', background: 'var(--bg-secondary)', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
                        <button 
                          onClick={() => onUpdateCartQty(item.id, -1, item.selectedSize || 'M')}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateCartQty(item.id, 1, item.selectedSize || 'M')}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                    <button 
                      onClick={() => onUpdateCartQty(item.id, -item.quantity, item.selectedSize || 'M')}
                      style={{ background: 'none', border: 'none', color: '#d9534f', alignSelf: 'center', cursor: 'pointer' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', background: 'var(--accent-gold-light)', maxHeight: '60vh', overflowY: 'auto' }}>
                  {/* Promo Input Area */}
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <input
                        type="text"
                        placeholder="Enter coupon (GDINEW)"
                        className="form-input"
                        style={{ padding: '0.5rem', fontSize: '0.85rem' }}
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        disabled={promoApplied}
                      />
                      <button
                        className="btn-primary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                        onClick={applyPromo}
                        disabled={promoApplied}
                      >
                        {promoApplied ? 'Applied' : 'Apply'}
                      </button>
                    </div>
                    {promoError && (
                      <div style={{ color: '#d9534f', fontSize: '0.8rem', marginTop: '0.25rem' }}>
                        {promoError}
                      </div>
                    )}
                    {promoApplied && (
                      <div style={{ color: '#28a745', fontSize: '0.8rem', marginTop: '0.25rem', fontWeight: 'bold' }}>
                        15% first-time discount applied successfully!
                      </div>
                    )}
                  </div>

                  {/* Bulk Volume Discount Calculation */}
                  {(() => {
                    const isBulk = cartItemCount >= 50;
                    const finalDiscountRate = isBulk ? 0.20 : (promoApplied ? 0.15 : 0);
                    const discountValue = cartTotal * finalDiscountRate;
                    const checkoutTotal = cartTotal - discountValue;

                    return (
                      <>
                        {isBulk && (
                          <div style={{ 
                            background: '#d4edda', 
                            color: '#155724', 
                            padding: '0.5rem 0.8rem', 
                            borderRadius: '6px', 
                            fontSize: '0.85rem', 
                            fontWeight: '600', 
                            marginBottom: '1rem',
                            border: '1px solid #c3e6cb'
                          }}>
                            ✓ 20% Bulk Order discount auto-applied!
                          </div>
                        )}

                        {/* Interactive Billing Fields */}
                        <div style={{ borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '1rem', marginBottom: '1.25rem' }}>
                          <h4 style={{ margin: '0 0 0.75rem 0', fontSize: '0.95rem', fontWeight: 'bold' }}>Payment Billing Details</h4>
                          
                          {/* 2x2 Payment Method Selector Grid */}
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '1rem' }}>
                            {[
                              { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
                              { id: 'upi', label: 'UPI Payments', icon: Smartphone },
                              { id: 'netbanking', label: 'Net Banking', icon: Building },
                              { id: 'cod', label: 'Cash on Delivery', icon: Truck }
                            ].map(item => {
                              const IconComponent = item.icon;
                              const isSelected = paymentMethod === item.id;
                              return (
                                <div
                                  key={item.id}
                                  onClick={() => setPaymentMethod(item.id)}
                                  style={{
                                    border: isSelected ? '2px solid var(--accent-gold)' : '1px solid var(--border-color)',
                                    background: isSelected ? 'var(--accent-gold-light)' : 'white',
                                    borderRadius: '8px',
                                    padding: '0.75rem',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.4rem',
                                    textAlign: 'center',
                                    position: 'relative',
                                    transition: 'var(--transition-smooth)',
                                    boxShadow: isSelected ? '0 4px 10px rgba(197, 168, 128, 0.15)' : 'none'
                                  }}
                                >
                                  <IconComponent size={20} style={{ color: isSelected ? 'var(--accent-gold)' : 'var(--text-secondary)' }} />
                                  <span style={{ fontSize: '0.75rem', fontWeight: '600', color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                                    {item.label}
                                  </span>
                                  {isSelected && (
                                    <span style={{
                                      position: 'absolute',
                                      top: '4px',
                                      right: '4px',
                                      background: 'var(--accent-gold)',
                                      color: 'white',
                                      borderRadius: '50%',
                                      width: '14px',
                                      height: '14px',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center'
                                    }}>
                                      <Check size={10} strokeWidth={3} />
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* Payment Form Fields */}
                          {paymentMethod === 'card' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                              <input type="text" placeholder="Cardholder Name" className="form-input" style={{ padding: '0.5rem', fontSize: '0.8rem' }} defaultValue="GDI Patron" />
                              <input type="text" placeholder="Card Number (4111 2222 3333 4444)" className="form-input" style={{ padding: '0.5rem', fontSize: '0.8rem' }} defaultValue="4111 2222 3333 4444" />
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                <input type="text" placeholder="Expiry Date (MM/YY)" className="form-input" style={{ padding: '0.5rem', fontSize: '0.8rem' }} defaultValue="12/29" />
                                <input type="password" placeholder="CVV" className="form-input" style={{ padding: '0.5rem', fontSize: '0.8rem' }} defaultValue="123" />
                              </div>
                            </div>
                          )}

                          {paymentMethod === 'upi' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Select UPI Provider:</span>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.4rem' }}>
                                {[
                                  { id: 'gpay', name: 'Google Pay' },
                                  { id: 'phonepe', name: 'PhonePe' },
                                  { id: 'paytm', name: 'Paytm' }
                                ].map(provider => (
                                  <button
                                    key={provider.id}
                                    type="button"
                                    onClick={() => setUpiProvider(provider.id)}
                                    style={{
                                      padding: '0.4rem 0.6rem',
                                      fontSize: '0.75rem',
                                      borderRadius: '6px',
                                      border: '1px solid',
                                      borderColor: upiProvider === provider.id ? 'var(--accent-gold)' : 'var(--border-color)',
                                      background: upiProvider === provider.id ? 'var(--accent-gold-light)' : 'white',
                                      color: upiProvider === provider.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                                      fontWeight: '600'
                                    }}
                                  >
                                    {provider.name}
                                  </button>
                                ))}
                              </div>
                              
                              <div style={{ position: 'relative', marginTop: '0.25rem' }}>
                                <input 
                                  type="text" 
                                  placeholder={upiProvider === 'gpay' ? 'Enter Google Pay UPI ID (e.g. mobile@okaxis)' : upiProvider === 'phonepe' ? 'Enter PhonePe UPI ID (e.g. mobile@ybl)' : 'Enter UPI ID (e.g. user@paytm)'} 
                                  className="form-input" 
                                  style={{ padding: '0.5rem', fontSize: '0.8rem', width: '100%' }} 
                                />
                              </div>
                            </div>
                          )}

                          {paymentMethod === 'netbanking' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Select Bank:</span>
                              <select 
                                className="form-input" 
                                style={{ padding: '0.5rem', fontSize: '0.8rem' }}
                                value={selectedBank}
                                onChange={(e) => setSelectedBank(e.target.value)}
                              >
                                <option value="sbi">State Bank of India (SBI)</option>
                                <option value="hdfc">HDFC Bank</option>
                                <option value="icici">ICICI Bank</option>
                                <option value="axis">Axis Bank</option>
                              </select>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>You will be redirected to your bank to complete payment secure authentication.</span>
                            </div>
                          )}

                          {paymentMethod === 'cod' && (
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', padding: '0.6rem 0.75rem', background: 'rgba(0,0,0,0.03)', borderRadius: '6px', lineHeight: '1.4', border: '1px dashed var(--border-color)' }}>
                              Pay cash or card when order is delivered. Safe & Secure.
                            </div>
                          )}
                        </div>

                        {/* Summary Details */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span>Subtotal:</span>
                            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                          </div>
                          {finalDiscountRate > 0 && (
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#d9534f', fontWeight: '500' }}>
                              <span>Discount ({finalDiscountRate * 100}%):</span>
                              <span>-₹{discountValue.toLocaleString('en-IN')}</span>
                            </div>
                          )}
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: 'bold', borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '0.5rem' }}>
                            <span>Total amount:</span>
                            <span style={{ fontFamily: 'Playfair Display', fontSize: '1.3rem' }}>
                              ₹{checkoutTotal.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>

                         <button 
                           className="btn-primary" 
                           style={{ width: '100%', padding: '1rem' }}
                           onClick={() => {
                             if (!currentUser) {
                               setIsCartOpen(false);
                               onNavigateToCustomer();
                               alert("Please sign in or register to place your order!");
                               return;
                             }
                             setIsCartOpen(false);
                             setShowDeliveryModal(true);
                           }}
                         >
                           Proceed to Checkout
                         </button>
                      </>
                    );
                  })()}
                </div>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Drawer Overlay */}
      {isWishlistOpen && (
        <div 
          className="modal-overlay" 
          onClick={() => setIsWishlistOpen(false)}
          style={{ justifyContent: 'flex-end', padding: 0 }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '450px',
              height: '100vh',
              background: 'var(--bg-primary)',
              boxShadow: '-10px 0 30px rgba(0,0,0,0.15)',
              display: 'flex',
              flexDirection: 'column',
              borderLeft: '1px solid var(--border-color)',
              animation: 'slideIn 0.3s ease'
            }}
          >
            {/* Wishlist Header */}
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ color: '#d9534f' }}>❤️</span> My Wishlist ({wishlist.length})
              </h3>
              <button 
                onClick={() => setIsWishlistOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            {/* Wishlist Items List */}
            <div style={{ flexGrow: 1, overflowY: 'auto', padding: '1.5rem' }}>
              {wishlist.length === 0 ? (
                <div style={{ textAlign: 'center', marginTop: '5rem', color: 'var(--text-secondary)' }}>
                  <span style={{ fontSize: '3rem' }}>🤍</span>
                  <p>Your wishlist is empty.</p>
                </div>
              ) : (
                wishlist.map(wishId => {
                  const item = products.find(p => p.id === wishId);
                  if (!item) return null;
                  return (
                    <div 
                      key={item.id} 
                      style={{ 
                        display: 'flex', 
                        gap: '1rem', 
                        paddingBottom: '1.25rem', 
                        marginBottom: '1.25rem', 
                        borderBottom: '1px solid rgba(197,168,128,0.1)' 
                      }}
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        style={{ width: '70px', height: '90px', objectFit: 'cover', borderRadius: '6px' }} 
                      />
                      <div style={{ flexGrow: 1 }}>
                        <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem' }}>{item.title}</h4>
                        <div style={{ color: 'var(--accent-gold)', fontWeight: 'bold', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                          ₹{Number(item.price).toLocaleString('en-IN')}
                        </div>
                        
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button
                            className="btn-primary"
                            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                            onClick={() => {
                              onAddToCart({ ...item, selectedSize: item.category.toLowerCase() === 'saree' ? 'Free Size' : 'M' });
                              onToggleWishlist(item.id);
                              setIsWishlistOpen(false);
                              setIsCartOpen(true);
                            }}
                          >
                            Move to Bag
                          </button>
                          <button
                            className="btn-secondary"
                            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', color: '#d9534f' }}
                            onClick={() => onToggleWishlist(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>✕</button>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div style={{ maxHeight: '500px', overflow: 'hidden' }}>
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
              <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <span style={{ 
                  color: 'var(--accent-gold)', 
                  fontWeight: '600', 
                  textTransform: 'uppercase', 
                  fontSize: '0.85rem', 
                  letterSpacing: '0.1em',
                  marginBottom: '0.5rem',
                  display: 'block'
                }}>
                  {selectedProduct.category}
                </span>
                <h2 style={{ fontSize: '2.2rem', marginBottom: '1rem', lineHeight: '1.2' }}>{selectedProduct.title}</h2>
                <p style={{ fontSize: '1.6rem', color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '1rem', fontFamily: 'Playfair Display' }}>
                  ₹{Number(selectedProduct.price).toLocaleString('en-IN')}
                </p>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>{selectedProduct.description}</p>

                {/* Size Selection Buttons with Stock Warnings */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                    {selectedProduct.category.toLowerCase() === 'saree' ? 'Size:' : 'Select Size (Stock Level):'}
                  </span>
                  {selectedProduct.category.toLowerCase() === 'saree' ? (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <span style={{
                        padding: '0.5rem 1rem',
                        fontSize: '0.9rem',
                        border: '1px solid var(--text-primary)',
                        background: 'var(--text-primary)',
                        color: 'white',
                        borderRadius: '6px',
                        fontWeight: 'bold'
                      }}>
                        Free Size
                      </span>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {['S', 'M', 'L', 'XL'].map(size => {
                        const stock = selectedProduct.sizesStock ? selectedProduct.sizesStock[size] : 10;
                        const isOutOfStock = stock <= 0;
                        const isLowStock = stock > 0 && stock <= 5;
                        
                        return (
                          <button
                            key={size}
                            disabled={isOutOfStock}
                            onClick={() => setSelectedSize(size)}
                            style={{
                              minWidth: '60px',
                              padding: '0.5rem',
                              border: '1px solid',
                              borderColor: selectedSize === size ? 'var(--text-primary)' : 'var(--border-color)',
                              background: selectedSize === size ? 'var(--text-primary)' : 'white',
                              color: selectedSize === size ? 'white' : 'var(--text-primary)',
                              borderRadius: '6px',
                              cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                              opacity: isOutOfStock ? 0.4 : 1,
                              position: 'relative'
                            }}
                            title={`Stock: ${stock}`}
                          >
                            {size}
                            {isLowStock && (
                              <span style={{
                                position: 'absolute',
                                top: '-5px',
                                right: '-5px',
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: '#d9534f'
                              }} title="Low Stock!" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  {/* Current Selected Stock Message */}
                  {(() => {
                    const sizeKey = selectedProduct.category.toLowerCase() === 'saree' ? 'Free Size' : selectedSize;
                    const currentStock = selectedProduct.sizesStock ? (selectedProduct.sizesStock[sizeKey] !== undefined ? selectedProduct.sizesStock[sizeKey] : 10) : 10;
                    return (
                      <span style={{ display: 'block', fontSize: '0.8rem', color: currentStock <= 5 ? '#d9534f' : 'var(--text-secondary)', marginTop: '0.5rem', fontWeight: '500' }}>
                        {currentStock <= 0 
                          ? `Size ${sizeKey} is currently Out of Stock.` 
                          : currentStock <= 5 
                          ? `Hurry! Only ${currentStock} pieces left in Size ${sizeKey}!`
                          : `In Stock: ${currentStock} pieces left.`
                        }
                      </span>
                    );
                  })()}
                </div>
                
                <button 
                  className="btn-primary" 
                  disabled={selectedProduct.sizesStock ? (selectedProduct.sizesStock[selectedProduct.category.toLowerCase() === 'saree' ? 'Free Size' : selectedSize] <= 0) : false}
                  style={{ alignSelf: 'flex-start', padding: '1rem 2rem' }}
                  onClick={() => {
                    onAddToCart({ ...selectedProduct, selectedSize: selectedProduct.category.toLowerCase() === 'saree' ? 'Free Size' : selectedSize });
                    setSelectedProduct(null);
                    setIsCartOpen(true);
                  }}
                >
                  Add to Bag
                </button>
              </div>

              {/* Reviews Section */}
              <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)', textAlign: 'left' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', fontFamily: 'Playfair Display' }}>
                  Customer Reviews ({(selectedProduct.reviews || []).length})
                </h3>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                  {/* Left: Overall rating and Write review */}
                  <div>
                    <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center', marginBottom: '1.5rem' }}>
                      <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-gold)' }}>
                        {(() => {
                          const reviews = selectedProduct.reviews || [];
                          if (reviews.length === 0) return '0.0';
                          const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
                          return avg.toFixed(1);
                        })()}
                      </div>
                      <div style={{ color: 'var(--accent-gold)', margin: '0.25rem 0' }}>★★★★★</div>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Average customer rating</span>
                    </div>

                    {currentUser ? (
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          const ratingVal = e.target.elements.ratingSelect.value;
                          const commentVal = e.target.elements.commentText.value;
                          if (!commentVal) return;
                          onAddReview(selectedProduct.id, Number(ratingVal), commentVal);
                          
                          setSelectedProduct(prev => ({
                            ...prev,
                            reviews: [
                              ...(prev.reviews || []),
                              { id: Date.now(), author: currentUser.name, rating: Number(ratingVal), comment: commentVal, date: new Date().toISOString() }
                            ]
                          }));
                          e.target.reset();
                        }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                      >
                        <h4 style={{ margin: 0, fontSize: '1rem' }}>Write a Review</h4>
                        <div className="form-group">
                          <label className="form-label" style={{ fontSize: '0.8rem' }}>Rating</label>
                          <select name="ratingSelect" className="form-input" style={{ padding: '0.4rem' }}>
                            <option value="5">★★★★★ (5 Stars)</option>
                            <option value="4">★★★★☆ (4 Stars)</option>
                            <option value="3">★★★☆☆ (3 Stars)</option>
                            <option value="2">★★☆☆☆ (2 Stars)</option>
                            <option value="1">★☆☆☆☆ (1 Star)</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label" style={{ fontSize: '0.8rem' }}>Comment</label>
                          <textarea 
                            name="commentText" 
                            className="form-input" 
                            rows="2" 
                            placeholder="Share your thoughts on fabric, fitting, style..." 
                            required 
                            style={{ resize: 'vertical', fontFamily: 'inherit' }}
                          />
                        </div>
                        <button type="submit" className="btn-primary" style={{ padding: '0.5rem 1rem', alignSelf: 'flex-start', fontSize: '0.85rem' }}>
                          Submit Review
                        </button>
                      </form>
                    ) : (
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px' }}>
                        Please log in as a customer to write a review.
                      </div>
                    )}
                  </div>

                  {/* Right: Reviews List */}
                  <div style={{ maxHeight: '350px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {(selectedProduct.reviews || []).length === 0 ? (
                      <div style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '2rem' }}>
                        No reviews yet. Be the first to share your experience!
                      </div>
                    ) : (
                      (selectedProduct.reviews || []).map(r => (
                        <div key={r.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '0.75rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                            <strong style={{ fontSize: '0.95rem' }}>{r.author}</strong>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                              {new Date(r.date).toLocaleDateString()}
                            </span>
                          </div>
                          <div style={{ color: 'var(--accent-gold)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                            {'★'.repeat(r.rating) + '☆'.repeat(5 - r.rating)}
                          </div>
                          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                            {r.comment}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delivery & Customization Configurator Modal */}
      {showDeliveryModal && (
        <div className="modal-overlay" onClick={() => setShowDeliveryModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '800px', width: '90%', maxHeight: '90vh', overflowY: 'auto' }}>
            <button className="modal-close" onClick={() => setShowDeliveryModal(false)}>✕</button>
            <h2 style={{ fontSize: '2rem', borderBottom: '2px solid var(--accent-gold)', paddingBottom: '0.75rem', marginBottom: '1.5rem', fontFamily: 'Playfair Display' }}>
              Shipping, Customization & Gift Details
            </h2>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (deliveryOption !== 'pickup' && (!address || !city || !state || !zipCode)) {
                alert("Please fill in all shipping fields.");
                return;
              }
              if (!fullName || !phone) {
                alert("Please fill in Name and Phone Number.");
                return;
              }
              
              const calculatedShippingFee = deliveryOption === 'pickup' ? 0 : (deliveryOption === 'express' ? 250 : (cartTotal >= 1500 ? 0 : 100));
              
              onCheckout(finalDiscountRate, {
                fullName,
                phone,
                address: deliveryOption === 'pickup' ? 'N/A (Store Pickup)' : address,
                city: deliveryOption === 'pickup' ? 'N/A' : city,
                state: deliveryOption === 'pickup' ? 'N/A' : state,
                zipCode: deliveryOption === 'pickup' ? 'N/A' : zipCode,
                deliveryOption,
                customizationNotes,
                necklineStyle,
                sleeveStyle,
                bustSize,
                waistSize,
                heightCm,
                isGift,
                giftMessage: isGift ? giftMessage : '',
                shippingFee: calculatedShippingFee
              });
              
              setShowDeliveryModal(false);
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', textAlign: 'left' }}>
                {/* Left Side: Delivery Options & Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--accent-gold)' }}>1. Delivery Option</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {[
                      { id: 'standard', title: 'Standard Courier Delivery', desc: cartTotal >= 1500 ? 'FREE (Orders above ₹1,500)' : '₹100 (Est. 3-5 business days)' },
                      { id: 'express', title: 'Express Courier Delivery', desc: '₹250 (Est. 1-2 business days)' },
                      { id: 'pickup', title: 'Self-Pickup at Boutique Store', desc: 'FREE (Ready in 2 hours)' }
                    ].map(opt => (
                      <label 
                        key={opt.id}
                        style={{
                          border: deliveryOption === opt.id ? '2px solid var(--accent-gold)' : '1px solid var(--border-color)',
                          background: deliveryOption === opt.id ? 'var(--accent-gold-light)' : 'white',
                          borderRadius: '8px',
                          padding: '1rem',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.25rem',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
                          <input 
                            type="radio" 
                            name="deliveryOpt" 
                            checked={deliveryOption === opt.id}
                            onChange={() => setDeliveryOption(opt.id)}
                            style={{ accentColor: 'var(--accent-gold)' }}
                          />
                          {opt.title}
                        </div>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', paddingLeft: '1.5rem' }}>
                          {opt.desc}
                        </span>
                      </label>
                    ))}
                  </div>

                  {/* Customer Information */}
                  <h3 style={{ fontSize: '1.2rem', marginTop: '1rem', marginBottom: '0.5rem', color: 'var(--accent-gold)' }}>2. Contact Information</h3>
                  <div className="form-group">
                    <label className="form-label">Recipient's Full Name</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input 
                      type="tel" 
                      className="form-input" 
                      placeholder="e.g. +91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required 
                    />
                  </div>
                </div>

                {/* Right Side: Shipping Form, Stitching Customization & Gift wrap */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {deliveryOption !== 'pickup' ? (
                    <div>
                      <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--accent-gold)' }}>3. Courier Shipping Address</h3>
                      <div className="form-group">
                        <label className="form-label">Address Line</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          placeholder="Street Address, Apartment, Suite"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          required 
                        />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                        <div className="form-group">
                          <label className="form-label">City</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            required 
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">State</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                            required 
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Postal / Zip Code</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          value={zipCode}
                          onChange={(e) => setZipCode(e.target.value)}
                          required 
                        />
                      </div>
                    </div>
                  ) : (
                    <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '12px', border: '1px dashed var(--accent-gold)' }}>
                      <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-gold)' }}>Pickup Location Details</h4>
                      <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
                        <strong>GDI Luxury Boutique</strong><br />
                        12, Royal Arcade, Cathedral Road,<br />
                        Chennai, Tamil Nadu - 600086<br />
                        Timings: 10:00 AM - 8:30 PM (Daily)
                      </p>
                    </div>
                  )}

                  {/* Boutique Custom Stitching notes */}
                  <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--accent-gold)' }}>
                      4. Stitching & Tailoring Options
                    </h3>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                      <div className="form-group">
                        <label className="form-label" style={{ fontSize: '0.8rem' }}>Neckline Style</label>
                        <select 
                          className="form-input" 
                          value={necklineStyle} 
                          onChange={(e) => setNecklineStyle(e.target.value)}
                          style={{ padding: '0.4rem' }}
                        >
                          <option value="Round Neck">Round Neck</option>
                          <option value="V-Neck">V-Neck</option>
                          <option value="Collar Neck">Collar Neck</option>
                          <option value="Boat Neck">Boat Neck</option>
                          <option value="Square Neck">Square Neck</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label className="form-label" style={{ fontSize: '0.8rem' }}>Sleeve Style</label>
                        <select 
                          className="form-input" 
                          value={sleeveStyle} 
                          onChange={(e) => setSleeveStyle(e.target.value)}
                          style={{ padding: '0.4rem' }}
                        >
                          <option value="Half Sleeves">Half Sleeves</option>
                          <option value="Full Sleeves">Full Sleeves</option>
                          <option value="3/4th Sleeves">3/4th Sleeves</option>
                          <option value="Sleeveless">Sleeveless</option>
                          <option value="Cap Sleeves">Cap Sleeves</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <div className="form-group">
                        <label className="form-label" style={{ fontSize: '0.8rem' }}>Height (cm)</label>
                        <input 
                          type="number" 
                          placeholder="e.g. 165" 
                          className="form-input" 
                          value={heightCm}
                          onChange={(e) => setHeightCm(e.target.value)}
                          style={{ padding: '0.4rem' }}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontSize: '0.8rem' }}>Bust (in)</label>
                        <input 
                          type="number" 
                          placeholder="e.g. 36" 
                          className="form-input" 
                          value={bustSize}
                          onChange={(e) => setBustSize(e.target.value)}
                          style={{ padding: '0.4rem' }}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" style={{ fontSize: '0.8rem' }}>Waist (in)</label>
                        <input 
                          type="number" 
                          placeholder="e.g. 30" 
                          className="form-input" 
                          value={waistSize}
                          onChange={(e) => setWaistSize(e.target.value)}
                          style={{ padding: '0.4rem' }}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label" style={{ fontSize: '0.8rem' }}>Fitting Notes</label>
                      <textarea 
                        className="form-input" 
                        rows="2"
                        placeholder="Additional fitting or styling requirements..."
                        value={customizationNotes}
                        onChange={(e) => setCustomizationNotes(e.target.value)}
                        style={{ resize: 'vertical', fontFamily: 'inherit' }}
                      />
                    </div>
                  </div>

                  {/* Gift Wrap options */}
                  <div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', cursor: 'pointer' }}>
                      <input 
                        type="checkbox"
                        checked={isGift}
                        onChange={(e) => setIsGift(e.target.checked)}
                        style={{ accentColor: 'var(--accent-gold)' }}
                      />
                      🎁 Wrap as a Gift (Personalized message)
                    </label>
                    {isGift && (
                      <div className="form-group" style={{ marginTop: '0.5rem' }}>
                        <textarea 
                          className="form-input"
                          rows="2"
                          placeholder="Write your greeting note here..."
                          value={giftMessage}
                          onChange={(e) => setGiftMessage(e.target.value)}
                          style={{ resize: 'vertical', fontFamily: 'inherit' }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Pricing & Confirmation Summary */}
              <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  {(() => {
                    const calculatedShippingFee = deliveryOption === 'pickup' ? 0 : (deliveryOption === 'express' ? 250 : (cartTotal >= 1500 ? 0 : 100));
                    const finalTotalAmount = cartTotal - discountValue + calculatedShippingFee;
                    return (
                      <div style={{ textAlign: 'left' }}>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Final Order Summary (including taxes & delivery)</span>
                        <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'var(--text-primary)', fontFamily: 'Playfair Display' }}>
                          Total: ₹{finalTotalAmount.toLocaleString('en-IN')}
                        </div>
                      </div>
                    );
                  })()}
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button type="button" className="btn-secondary" onClick={() => setShowDeliveryModal(false)}>Cancel</button>
                    <button type="submit" className="btn-primary" style={{ padding: '0.8rem 2rem' }}>Confirm & Place Order</button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Designer Footer */}
      <footer className="footer-designer">
        <p>© 2026 GDI Boutique. Handcrafted with elegance.</p>
        <p>Managed securely with <span>GDI Admin Suite</span></p>
      </footer>
    </div>
  );
}
