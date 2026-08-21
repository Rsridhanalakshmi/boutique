import React, { useState } from 'react';
import { Home, User, ShoppingBag, Mail, Lock, Gift } from 'lucide-react';

export default function CustomerDashboard({ currentUser, orders, onLogin, onRegister, onLogout, onNavigateHome }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegistering) {
      if (!name || !email || !password) {
        setError('Please fill in all fields.');
        return;
      }
      onRegister({ name, email, password });
      setIsRegistering(false);
      setError('');
    } else {
      if (!email || !password) {
        setError('Please enter your credentials.');
        return;
      }
      const success = onLogin(email, password);
      if (!success) {
        setError('Invalid credentials. Feel free to register a new account!');
      } else {
        setError('');
      }
    }
  };

  // 1. LOGIN & REGISTRATION CARD
  if (!currentUser) {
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
            <User size={28} />
          </div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>
            {isRegistering ? 'Create Customer Account' : 'Customer Sign In'}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            {isRegistering 
              ? 'Join GDI Loyalty Club and unlock premium access' 
              : 'Sign in to review order history and loyalty points'}
          </p>

          <form onSubmit={handleSubmit}>
            {isRegistering && (
              <div className="form-group" style={{ textAlign: 'left' }}>
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter name"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label">Email Address</label>
              <input
                type="email"
                placeholder="customer@example.com"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p style={{ color: '#d9534f', fontSize: '0.85rem', margin: '-1rem 0 1rem 0', textAlign: 'left' }}>
                {error}
              </p>
            )}

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.8rem' }}>
              {isRegistering ? 'Register & Join' : 'Log In'}
            </button>
          </form>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '1rem' }}>
            {isRegistering ? 'Already have an account?' : "Don't have an account yet?"}{' '}
            <button
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError('');
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent-gold)',
                fontWeight: '600',
                padding: 0,
                textDecoration: 'underline'
              }}
            >
              {isRegistering ? 'Sign In' : 'Sign Up Now'}
            </button>
          </p>

          <button 
            className="btn-secondary" 
            style={{ width: '100%', marginTop: '1.5rem', padding: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            onClick={onNavigateHome}
          >
            <Home size={16} />
            Back to Storefront
          </button>
        </div>
      </div>
    );
  }

  const userOrders = orders.filter(o => o.customerEmail === currentUser.email);

  // 2. LOGGED IN CUSTOMER DASHBOARD
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="premium-header">
        <div className="header-container">
          <div className="brand-title">
            GDI<span>Loyalty Lounge</span>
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
              onClick={onLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="admin-container" style={{ flexGrow: 1 }}>
        {/* Profile Card Header */}
        <div style={{
          background: 'linear-gradient(135deg, var(--text-primary) 0%, #3a352f 100%)',
          color: 'white',
          borderRadius: '16px',
          padding: '2.5rem',
          marginBottom: '3rem',
          boxShadow: 'var(--card-shadow)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}>
          <div>
            <span style={{
              color: 'var(--accent-gold)',
              textTransform: 'uppercase',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              letterSpacing: '0.1em',
              display: 'block',
              marginBottom: '0.5rem'
            }}>
              Welcome Back
            </span>
            <h1 style={{ color: 'white', fontSize: '2.2rem', margin: 0 }}>{currentUser.name}</h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', marginTop: '0.5rem', margin: 0 }}>
              {currentUser.email}
            </p>
          </div>

          <div style={{
            background: 'rgba(197, 168, 128, 0.15)',
            border: '1px solid var(--accent-gold)',
            borderRadius: '12px',
            padding: '1rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <Gift size={32} style={{ color: 'var(--accent-gold)' }} />
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', textTransform: 'uppercase', fontWeight: 'bold' }}>
                Loyalty Tier
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'white' }}>GDI Gold Elite</div>
            </div>
          </div>
        </div>

        {/* Orders Section */}
        <div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingBag size={22} style={{ color: 'var(--accent-gold)' }} /> My Orders ({userOrders.length})
          </h2>

          <div className="admin-card" style={{ padding: '1rem', overflowX: 'auto' }}>
            {userOrders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 2rem', color: 'var(--text-secondary)' }}>
                <h3>You haven't placed any orders yet.</h3>
                <button className="btn-primary" style={{ marginTop: '1rem' }} onClick={onNavigateHome}>
                  Shop Our Collection
                </button>
              </div>
            ) : (
              <table className="admin-list-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Delivery & Style Notes</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {userOrders.map(order => {
                    const getDeliveryEstimateText = () => {
                      if (!order.shippingDetails) return null;
                      const orderDate = new Date(order.date);
                      if (order.shippingDetails.deliveryOption === 'pickup') {
                        return `Ready for pickup (Store Pickup)`;
                      }
                      const minDays = order.shippingDetails.deliveryOption === 'express' ? 1 : 3;
                      const maxDays = order.shippingDetails.deliveryOption === 'express' ? 2 : 5;
                      const minDate = new Date(order.date);
                      minDate.setDate(orderDate.getDate() + minDays);
                      const maxDate = new Date(order.date);
                      maxDate.setDate(orderDate.getDate() + maxDays);
                      return `Est. Delivery: ${minDate.toLocaleDateString()} - ${maxDate.toLocaleDateString()}`;
                    };

                    return (
                      <tr key={order.id}>
                        <td style={{ fontFamily: 'monospace', fontWeight: 'bold' }}>#{order.id.toString().slice(-6)}</td>
                        <td>{new Date(order.date).toLocaleDateString()}</td>
                        <td>
                          <div style={{ fontSize: '0.9rem' }}>
                            {order.items.map(item => `${item.title} (x${item.quantity})`).join(', ')}
                          </div>
                        </td>
                        <td>
                          {order.shippingDetails ? (
                            <div style={{ fontSize: '0.85rem', lineHeight: '1.4', minWidth: '220px' }}>
                              <div style={{ fontWeight: 'bold', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                {order.shippingDetails.deliveryOption === 'pickup' ? '🏪 Store Pickup' : order.shippingDetails.deliveryOption === 'express' ? '⚡ Express Courier' : '🚚 Standard Courier'}
                              </div>
                              <div style={{ color: 'var(--text-secondary)' }}>
                                <strong>To:</strong> {order.shippingDetails.fullName} ({order.shippingDetails.phone})
                              </div>
                              {order.shippingDetails.deliveryOption !== 'pickup' && (
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.15rem' }}>
                                  {order.shippingDetails.address}, {order.shippingDetails.city}, {order.shippingDetails.state} - {order.shippingDetails.zipCode}
                                </div>
                              )}
                              {(order.shippingDetails.customizationNotes || order.shippingDetails.necklineStyle || order.shippingDetails.sleeveStyle) && (
                                <div style={{ marginTop: '0.4rem', padding: '0.5rem', background: '#f5f0eb', borderRadius: '6px', borderLeft: '3px solid var(--accent-gold)', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                                  <div style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>✂️ Tailor Design Specs:</div>
                                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                                    <div>Style: <strong>{order.shippingDetails.necklineStyle || 'Round'} / {order.shippingDetails.sleeveStyle || 'Half'}</strong></div>
                                    <div>Size: <strong>{order.shippingDetails.bustSize ? `B:${order.shippingDetails.bustSize}" W:${order.shippingDetails.waistSize}" H:${order.shippingDetails.heightCm}cm` : 'Standard'}</strong></div>
                                  </div>
                                  {order.shippingDetails.customizationNotes && (
                                    <div style={{ color: 'var(--text-secondary)', fontStyle: 'italic', borderTop: '1px dashed #ccc', paddingTop: '0.2rem', marginTop: '0.2rem' }}>
                                      Note: "{order.shippingDetails.customizationNotes}"
                                    </div>
                                  )}
                                </div>
                              )}
                              {order.shippingDetails.isGift && (
                                <div style={{ marginTop: '0.4rem', fontSize: '0.8rem', color: '#b8860b' }}>
                                  🎁 <strong>Gift message:</strong> "{order.shippingDetails.giftMessage}"
                                </div>
                              )}
                            </div>
                          ) : (
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Store Walk-in / Legacy Order</span>
                          )}
                        </td>
                        <td style={{ fontWeight: 'bold' }}>₹{Number(order.total).toLocaleString('en-IN')}</td>
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <span style={{
                              alignSelf: 'start',
                              fontSize: '0.75rem',
                              fontWeight: 'bold',
                              padding: '0.2rem 0.5rem',
                              borderRadius: '4px',
                              textTransform: 'uppercase',
                              background: order.status === 'delivered' ? '#d4edda' : order.status === 'shipped' ? '#fff3cd' : '#f8d7da',
                              color: order.status === 'delivered' ? '#155724' : order.status === 'shipped' ? '#856404' : '#721c24'
                            }}>
                              {order.status}
                            </span>
                            
                            {/* Visual Shipment Progress Bar */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.25rem' }}>
                              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#28a745' }} title="Order Confirmed" />
                              <div style={{ width: '20px', height: '2px', background: (order.status === 'shipped' || order.status === 'delivered') ? '#28a745' : '#ccc' }} />
                              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: (order.status === 'shipped' || order.status === 'delivered') ? '#28a745' : '#ccc' }} title="Dispatched" />
                              <div style={{ width: '20px', height: '2px', background: order.status === 'delivered' ? '#28a745' : '#ccc' }} />
                              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: order.status === 'delivered' ? '#28a745' : '#ccc' }} title="Delivered" />
                            </div>

                            {order.shippingDetails && (
                              <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', fontWeight: 'bold' }}>
                                📅 {getDeliveryEstimateText()}
                              </div>
                            )}
                            
                            {/* Simulated SMS updates */}
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontStyle: 'italic', background: 'var(--bg-secondary)', padding: '0.4rem', borderRadius: '6px', marginTop: '0.25rem' }}>
                              💬 SMS Log: {order.status === 'delivered' 
                                ? `Your GDI order #${order.id.toString().slice(-6)} has been safely delivered! Thank you.`
                                : order.status === 'shipped'
                                ? `GDI update: Order #${order.id.toString().slice(-6)} has been dispatched via GDI Logistics.`
                                : `GDI order confirmed! We are stitching & reviewing item specs.`
                              }
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>

      <footer className="footer-designer">
        <p>© 2026 GDI Boutique. Handcrafted with elegance.</p>
        <p>Verified Secure Shopping Portal</p>
      </footer>
    </div>
  );
}
