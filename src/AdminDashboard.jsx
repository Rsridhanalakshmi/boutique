import React, { useState } from 'react';
import { LogOut, Plus, Trash2, Home, Lock, Settings, ClipboardList, CheckSquare } from 'lucide-react';

export default function AdminDashboard({ 
  products, 
  orders, 
  pendingProducts = [],
  onApproveProduct,
  onRejectProduct,
  onAddProduct, 
  onDeleteProduct, 
  onUpdateOrderStatus,
  onUpdateProductStock,
  onDeleteReview,
  onNavigateHome 
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [adminTab, setAdminTab] = useState('inventory'); // 'inventory' | 'orders'

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Saree');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123' || password === 'admin') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid password. Try "admin"');
    }
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !description) {
      alert("Please fill in all required fields!");
      return;
    }

    const defaultImages = {
      Saree: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      Kurti: "https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&w=600&q=80",
      Churidhar: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
      Lehenga: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
      "Western Wear": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
      Gown: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80"
    };

    const newProduct = {
      id: Date.now(),
      title,
      category,
      price: Number(price),
      description,
      image: image.trim() || defaultImages[category],
      sizesStock: category.toLowerCase() === 'saree' ? { "Free Size": 10 } : { S: 10, M: 10, L: 10, XL: 10 }
    };

    onAddProduct(newProduct);
    
    // Reset Form fields
    setTitle('');
    setPrice('');
    setDescription('');
    setImage('');
    alert("Product added successfully!");
  };

  // 1. LOGIN SCREEN STATE
  if (!isAuthenticated) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-secondary)',
        padding: '2rem'
      }}>
        <div className="admin-card" style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'var(--accent-gold-light)',
            color: 'var(--accent-gold)',
            marginBottom: '1.5rem'
          }}>
            <Lock size={28} />
          </div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>GDI Management</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Enter credential passcode to access database
          </p>

          <form onSubmit={handleLogin}>
            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label">Admin Passcode</label>
              <input
                type="password"
                placeholder="Enter password (e.g. admin)"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p style={{ color: '#d9534f', fontSize: '0.85rem', margin: '-1rem 0 1rem 0', textAlign: 'left' }}>{error}</p>}
            
            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.8rem' }}>
              Verify Access
            </button>
          </form>

          <button 
            className="btn-secondary" 
            style={{ width: '100%', marginTop: '1rem', padding: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            onClick={onNavigateHome}
          >
            <Home size={16} />
            Back to Storefront
          </button>
        </div>
      </div>
    );
  }

  // 2. DASHBOARD MAIN VIEW
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="premium-header">
        <div className="header-container">
          <div className="brand-title">
            GDI<span>Admin Panel</span>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              className="btn-secondary" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              onClick={onNavigateHome}
            >
              <Home size={16} />
              Storefront
            </button>
            <button 
              className="btn-primary" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#d9534f' }}
              onClick={() => setIsAuthenticated(false)}
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Admin Tab Switching Navigation */}
      <div style={{
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-color)',
        padding: '0.5rem 2rem'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '1.5rem' }}>
          <button 
            style={{
              background: 'none',
              border: 'none',
              padding: '1rem 0.5rem',
              fontSize: '0.95rem',
              fontWeight: '600',
              color: adminTab === 'inventory' ? 'var(--accent-gold)' : 'var(--text-secondary)',
              borderBottom: adminTab === 'inventory' ? '2px solid var(--accent-gold)' : '2px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              cursor: 'pointer'
            }}
            onClick={() => setAdminTab('inventory')}
          >
            <Settings size={16} />
            Inventory Database
          </button>
          
          <button 
            style={{
              background: 'none',
              border: 'none',
              padding: '1rem 0.5rem',
              fontSize: '0.95rem',
              fontWeight: '600',
              color: adminTab === 'orders' ? 'var(--accent-gold)' : 'var(--text-secondary)',
              borderBottom: adminTab === 'orders' ? '2px solid var(--accent-gold)' : '2px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              cursor: 'pointer'
            }}
            onClick={() => setAdminTab('orders')}
          >
            <ClipboardList size={16} />
            Orders Received ({orders.length})
          </button>

          <button 
            style={{
              background: 'none',
              border: 'none',
              padding: '1rem 0.5rem',
              fontSize: '0.95rem',
              fontWeight: '600',
              color: adminTab === 'moderation' ? 'var(--accent-gold)' : 'var(--text-secondary)',
              borderBottom: adminTab === 'moderation' ? '2px solid var(--accent-gold)' : '2px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              cursor: 'pointer'
            }}
            onClick={() => setAdminTab('moderation')}
          >
            <CheckSquare size={16} />
            Pending Approval ({pendingProducts.length})
          </button>

          <button 
            style={{
              background: 'none',
              border: 'none',
              padding: '1rem 0.5rem',
              fontSize: '0.95rem',
              fontWeight: '600',
              color: adminTab === 'reviews' ? 'var(--accent-gold)' : 'var(--text-secondary)',
              borderBottom: adminTab === 'reviews' ? '2px solid var(--accent-gold)' : '2px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              cursor: 'pointer'
            }}
            onClick={() => setAdminTab('reviews')}
          >
            <span style={{ fontSize: '0.95rem', lineHeight: 1 }}>⭐</span>
            Customer Reviews
          </button>
        </div>
      </div>

      <main className="admin-container" style={{ flexGrow: 1, marginTop: '2rem' }}>
        
        {/* INVENTORY DATABASE VIEW */}
        {adminTab === 'inventory' && (
          <>
            <div style={{ marginBottom: '2rem' }}>
              <h1 style={{ fontSize: '2.5rem' }}>Collection Management</h1>
              <p style={{ color: 'var(--text-secondary)' }}>Add new boutique selections or clean catalog listings.</p>
            </div>

            <div className="admin-grid">
              <div>
                <div className="admin-card">
                  <h3 style={{ fontSize: '1.4rem', borderBottom: '1px solid var(--bg-secondary)', paddingBottom: '0.75rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={20} /> Add New Collection Item
                  </h3>
                  
                  <form onSubmit={handleAddSubmit}>
                    <div className="form-group">
                      <label className="form-label">Product Title *</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Silk Banarasi Saree"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Category *</label>
                      <select
                        className="form-input"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        style={{ appearance: 'auto' }}
                      >
                        <option value="Saree">Saree</option>
                        <option value="Kurti">Kurti</option>
                        <option value="Churidhar">Churidhar</option>
                        <option value="Lehenga">Lehenga</option>
                        <option value="Western Wear">Western Wear</option>
                        <option value="Gown">Gown</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Price (INR) *</label>
                      <input
                        type="number"
                        className="form-input"
                        placeholder="e.g. 4500"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Description *</label>
                      <textarea
                        className="form-input"
                        rows="3"
                        placeholder="Product details, material guidelines..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        style={{ resize: 'vertical' }}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Image URL (Optional)</label>
                      <input
                        type="url"
                        className="form-input"
                        placeholder="Unsplash / external image link"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                      />
                      <small style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>
                        Leave blank to use default category placeholder image.
                      </small>
                    </div>

                    <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.8rem' }}>
                      Publish Product
                    </button>
                  </form>
                </div>
              </div>

              <div>
                <div className="admin-card" style={{ overflowX: 'auto' }}>
                  <h3 style={{ fontSize: '1.4rem', borderBottom: '1px solid var(--bg-secondary)', paddingBottom: '0.75rem', marginBottom: '1.5rem' }}>
                    Inventory Database ({products.length} Items)
                  </h3>

                  {products.length === 0 ? (
                    <p style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-secondary)' }}>No items in inventory.</p>
                  ) : (
                    <table className="admin-list-table">
                      <thead>
                        <tr>
                          <th>Image</th>
                          <th>Product</th>
                          <th>Category</th>
                          <th>Price</th>
                          <th>Size Inventory Stocks</th>
                          <th>Quick Restock Action</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map(prod => (
                          <tr key={prod.id}>
                            <td>
                              <img src={prod.image} alt={prod.title} className="admin-thumb" />
                            </td>
                            <td>
                              <div style={{ fontWeight: '600' }}>{prod.title}</div>
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '180px' }}>
                                {prod.description}
                              </div>
                            </td>
                            <td>
                              <span style={{ fontSize: '0.85rem', background: 'var(--bg-secondary)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                                {prod.category}
                              </span>
                            </td>
                            <td style={{ fontWeight: 'bold' }}>₹{Number(prod.price).toLocaleString('en-IN')}</td>
                            <td>
                              {prod.category.toLowerCase() === 'saree' ? (
                                (() => {
                                  const stock = prod.sizesStock ? (prod.sizesStock['Free Size'] !== undefined ? prod.sizesStock['Free Size'] : 0) : 0;
                                  const isLow = stock <= 5;
                                  return (
                                    <div style={{
                                      padding: '0.25rem 0.5rem',
                                      borderRadius: '4px',
                                      background: isLow ? '#f8d7da' : '#d4edda',
                                      color: isLow ? '#721c24' : '#155724',
                                      fontWeight: '600',
                                      textAlign: 'center'
                                    }}>
                                      Free Size: {stock}
                                    </div>
                                  );
                                })()
                              ) : (
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem', fontSize: '0.85rem' }}>
                                  {['S', 'M', 'L', 'XL'].map(size => {
                                    const stock = prod.sizesStock ? prod.sizesStock[size] : 10;
                                    const isLow = stock <= 5;
                                    return (
                                      <div key={size} style={{ 
                                        padding: '0.15rem 0.3rem', 
                                        borderRadius: '4px', 
                                        background: isLow ? '#f8d7da' : '#d4edda',
                                        color: isLow ? '#721c24' : '#155724',
                                        fontWeight: '600',
                                        textAlign: 'center'
                                      }}>
                                        {size}: {stock}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </td>
                            <td>
                              {/* Quick Batch Restock input widget (using standard form inputs to avoid hook violations) */}
                              <form 
                                onSubmit={(e) => {
                                  e.preventDefault();
                                  const sizeVal = prod.category.toLowerCase() === 'saree' ? 'Free Size' : e.target.elements.sizeSelect.value;
                                  const qtyVal = e.target.elements.qtyInput.value;
                                  if (!qtyVal || Number(qtyVal) <= 0) return;
                                  onUpdateProductStock(prod.id, sizeVal, Number(qtyVal));
                                  e.target.reset();
                                }} 
                                style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}
                              >
                                {prod.category.toLowerCase() === 'saree' ? (
                                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginRight: '0.25rem' }}>Free Size</span>
                                ) : (
                                  <select 
                                    name="sizeSelect"
                                    defaultValue="M"
                                    style={{ padding: '0.3rem', fontSize: '0.8rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                                  >
                                    <option value="S">S</option>
                                    <option value="M">M</option>
                                    <option value="L">L</option>
                                    <option value="XL">XL</option>
                                  </select>
                                )}
                                <input 
                                  name="qtyInput"
                                  type="number" 
                                  placeholder="Qty" 
                                  style={{ width: '50px', padding: '0.3rem', fontSize: '0.8rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}
                                  required
                                />
                                <button 
                                  type="submit" 
                                  className="btn-primary" 
                                  style={{ padding: '0.35rem 0.6rem', fontSize: '0.75rem' }}
                                >
                                  Add
                                </button>
                              </form>
                            </td>
                            <td>
                              <button
                                onClick={() => {
                                  if(confirm(`Are you sure you want to delete "${prod.title}"?`)) {
                                    onDeleteProduct(prod.id);
                                  }
                                }}
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  color: '#d9534f',
                                  cursor: 'pointer',
                                  padding: '0.5rem'
                                }}
                                title="Delete Item"
                              >
                                <Trash2 size={18} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ORDERS RECEIVED VIEW */}
        {adminTab === 'orders' && (
          <>
            <div style={{ marginBottom: '2rem' }}>
              <h1 style={{ fontSize: '2.5rem' }}>Customer Orders</h1>
              <p style={{ color: 'var(--text-secondary)' }}>Track purchases, dispatch orders, and change shipment status.</p>
            </div>

            <div className="admin-card" style={{ overflowX: 'auto' }}>
              {orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-secondary)' }}>
                  <h3>No orders received yet.</h3>
                  <p>When customer checkout is complete, order reports will display here.</p>
                </div>
              ) : (
                <table className="admin-list-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer Email</th>
                      <th>Date</th>
                      <th>Purchases</th>
                      <th>Delivery & Tailoring Notes</th>
                      <th>Total Amount</th>
                      <th>Current Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id}>
                        <td style={{ fontWeight: 'bold', fontFamily: 'monospace' }}>#{order.id.toString().slice(-6)}</td>
                        <td>{order.customerEmail}</td>
                        <td>{new Date(order.date).toLocaleDateString()}</td>
                        <td>
                          <div style={{ fontSize: '0.9rem' }}>
                            {order.items.map(i => `${i.title} (x${i.quantity})`).join(', ')}
                          </div>
                        </td>
                        <td>
                          {order.shippingDetails ? (
                            <div style={{ fontSize: '0.85rem', lineHeight: '1.4', minWidth: '220px' }}>
                              <div>
                                <strong>Method:</strong> <span style={{ textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--accent-gold)' }}>{order.shippingDetails.deliveryOption}</span>
                              </div>
                              <div>
                                <strong>To:</strong> {order.shippingDetails.fullName} ({order.shippingDetails.phone})
                              </div>
                              {order.shippingDetails.deliveryOption !== 'pickup' && (
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.1rem' }}>
                                  {order.shippingDetails.address}, {order.shippingDetails.city}, {order.shippingDetails.state} - {order.shippingDetails.zipCode}
                                </div>
                              )}
                              {(order.shippingDetails.customizationNotes || order.shippingDetails.necklineStyle || order.shippingDetails.sleeveStyle) && (
                                <div style={{ marginTop: '0.4rem', padding: '0.3rem 0.5rem', background: '#fff3cd', color: '#856404', borderRadius: '4px', borderLeft: '3px solid #ffeeba', fontSize: '0.8rem' }}>
                                  ✂️ <strong>Stitching Specs:</strong>
                                  <div style={{ fontSize: '0.75rem', marginTop: '0.1rem' }}>
                                    Neck: <strong>{order.shippingDetails.necklineStyle || 'Round'}</strong> | Sleeve: <strong>{order.shippingDetails.sleeveStyle || 'Half'}</strong>
                                  </div>
                                  {order.shippingDetails.bustSize && (
                                    <div style={{ fontSize: '0.75rem' }}>
                                      Bust: <strong>{order.shippingDetails.bustSize}"</strong> | Waist: <strong>{order.shippingDetails.waistSize}"</strong> | Ht: <strong>{order.shippingDetails.heightCm}cm</strong>
                                    </div>
                                  )}
                                  {order.shippingDetails.customizationNotes && (
                                    <div style={{ fontStyle: 'italic', borderTop: '1px dashed #e6dbb8', paddingTop: '0.15rem', marginTop: '0.15rem' }}>
                                      Note: "{order.shippingDetails.customizationNotes}"
                                    </div>
                                  )}
                                </div>
                              )}
                              {order.shippingDetails.isGift && (
                                <div style={{ marginTop: '0.4rem', fontSize: '0.8rem', color: '#b8860b', fontWeight: '500' }}>
                                  🎁 <strong>Gift Msg:</strong> "{order.shippingDetails.giftMessage}"
                                </div>
                              )}
                            </div>
                          ) : (
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Store Walk-in / Legacy Order</span>
                          )}
                        </td>
                        <td style={{ fontWeight: 'bold' }}>₹{Number(order.total).toLocaleString('en-IN')}</td>
                        <td>
                          <span style={{
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '4px',
                            textTransform: 'uppercase',
                            background: order.status === 'delivered' ? '#d4edda' : order.status === 'shipped' ? '#fff3cd' : '#f8d7da',
                            color: order.status === 'delivered' ? '#155724' : order.status === 'shipped' ? '#856404' : '#721c24'
                          }}>
                            {order.status}
                          </span>
                        </td>
                        <td>
                          <select 
                            value={order.status} 
                            onChange={(e) => onUpdateOrderStatus(order.id, e.target.value)}
                            style={{
                              padding: '0.4rem 0.6rem',
                              fontSize: '0.85rem',
                              borderRadius: '6px',
                              border: '1px solid var(--border-color)',
                              background: 'white',
                              cursor: 'pointer'
                            }}
                          >
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}

        {/* MODERATION QUEUE VIEW */}
        {adminTab === 'moderation' && (
          <>
            <div style={{ marginBottom: '2rem' }}>
              <h1 style={{ fontSize: '2.5rem' }}>Moderation Queue</h1>
              <p style={{ color: 'var(--text-secondary)' }}>Review design catalog submissions uploaded by GDI Artisans.</p>
            </div>

            <div className="admin-card" style={{ overflowX: 'auto' }}>
              {pendingProducts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-secondary)' }}>
                  <h3>Moderation queue is clean.</h3>
                  <p>When designers upload new custom options, they will enter here for review.</p>
                </div>
              ) : (
                <table className="admin-list-table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Origin</th>
                      <th>Price</th>
                      <th>Action Decisions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingProducts.map(p => (
                      <tr key={p.id}>
                        <td>
                          <img src={p.image} alt={p.title} className="admin-thumb" />
                        </td>
                        <td>
                          <div style={{ fontWeight: '600' }}>{p.title}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{p.description}</div>
                        </td>
                        <td>
                          <span style={{ fontSize: '0.85rem', background: 'var(--bg-secondary)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                            {p.category}
                          </span>
                        </td>
                        <td>{p.origin}</td>
                        <td style={{ fontWeight: 'bold' }}>₹{p.price.toLocaleString('en-IN')}</td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                              className="btn-primary"
                              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', background: '#28a745' }}
                              onClick={() => onApproveProduct(p.id)}
                            >
                              Approve
                            </button>
                            <button
                              className="btn-primary"
                              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', background: '#d9534f' }}
                              onClick={() => onRejectProduct(p.id)}
                            >
                              Reject
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}

        {/* REVIEWS MANAGEMENT VIEW */}
        {adminTab === 'reviews' && (
          <>
            <div style={{ marginBottom: '2rem' }}>
              <h1 style={{ fontSize: '2.5rem' }}>Customer Reviews Management</h1>
              <p style={{ color: 'var(--text-secondary)' }}>Moderate rating submissions and delete inappropriate comments.</p>
            </div>

            <div className="admin-card" style={{ overflowX: 'auto' }}>
              {(() => {
                const allReviews = [];
                products.forEach(p => {
                  if (p.reviews && p.reviews.length > 0) {
                    p.reviews.forEach(r => {
                      allReviews.push({ ...r, productTitle: p.title, productId: p.id });
                    });
                  }
                });

                if (allReviews.length === 0) {
                  return (
                    <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-secondary)' }}>
                      <h3>No reviews submitted yet.</h3>
                      <p>When customers review products, they will appear here for moderation.</p>
                    </div>
                  );
                }

                return (
                  <table className="admin-list-table">
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Reviewer</th>
                        <th>Rating</th>
                        <th>Comment</th>
                        <th>Date</th>
                        <th>Action Decision</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allReviews.map(r => (
                        <tr key={r.id}>
                          <td style={{ fontWeight: '600' }}>{r.productTitle}</td>
                          <td>{r.author}</td>
                          <td style={{ color: 'var(--accent-gold)', fontWeight: 'bold' }}>
                            {'★'.repeat(r.rating) + '☆'.repeat(5 - r.rating)}
                          </td>
                          <td style={{ fontStyle: 'italic', maxWidth: '300px', whiteSpace: 'normal', wordBreak: 'break-word' }}>
                            "{r.comment}"
                          </td>
                          <td>{new Date(r.date).toLocaleDateString()}</td>
                          <td>
                            <button
                              className="btn-primary"
                              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', background: '#d9534f' }}
                              onClick={() => {
                                if (confirm("Are you sure you want to delete this customer comment?")) {
                                  onDeleteReview(r.productId, r.id);
                                }
                              }}
                            >
                              Delete Comment
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                );
              })()}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
