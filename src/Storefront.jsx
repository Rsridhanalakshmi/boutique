import React, { useState } from 'react';
import { Eye, Shield, ShoppingBag, Filter, User, ShoppingCart, Plus, Minus, Trash2, Palette, CreditCard, Smartphone, Building, Truck, Check } from 'lucide-react';

export default function Storefront({ 
  products, 
  currentUser, 
  cart, 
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
  const [selectedSize, setSelectedSize] = useState('M'); // default selected size for quick view modal
  const [cardSizes, setCardSizes] = useState({}); // { [productId]: size }

  // Promo Code States
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'upi' | 'netbanking' | 'cod'
  const [upiProvider, setUpiProvider] = useState('gpay'); // 'gpay' | 'phonepe' | 'paytm' | 'custom'
  const [selectedBank, setSelectedBank] = useState('sbi'); // 'sbi' | 'hdfc' | 'icici' | 'axis'

  const getProductCardSize = (productId) => {
    return cardSizes[productId] || 'M';
  };

  const categories = ['All', 'Saree', 'Kurti', 'Churidhar', 'Lehenga', 'Western Wear', 'Gown'];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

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
        <div className="product-image-container">
          <span className="product-category-badge">{product.category}</span>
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
                            setIsCartOpen(false);
                            onCheckout(finalDiscountRate);
                          }}
                        >
                          Place Custom Order
                        </button>
                      </>
                    );
                  })()}
                </div>
            )}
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
            </div>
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
