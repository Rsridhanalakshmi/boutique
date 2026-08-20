import React, { useState } from 'react';
import { Home, Plus, Lock, Landmark, FileText, CheckCircle, Clock } from 'lucide-react';

export default function DesignerDashboard({ pendingProducts, approvedProducts, onSubmitForApproval, onNavigateHome }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Saree');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [origin, setOrigin] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'designer123' || password === 'designer') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid passcode. Try "designer"');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !description || !origin) {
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

    const newDesign = {
      id: Date.now(),
      title,
      category,
      price: Number(price),
      description,
      origin,
      image: image.trim() || defaultImages[category],
      designerId: 'designer_gdi',
      designerName: 'GDI Master Artisan',
      status: 'pending',
      sizesStock: category.toLowerCase() === 'saree' ? { "Free Size": 10 } : { S: 10, M: 10, L: 10, XL: 10 }
    };

    onSubmitForApproval(newDesign);

    // Reset Form fields
    setTitle('');
    setPrice('');
    setDescription('');
    setImage('');
    setOrigin('');
    alert("Your design has been submitted to GDI Admin for approval!");
  };

  // Payout revenue calculations (e.g. mock sales)
  const mockSales = approvedProducts.length > 0 ? approvedProducts.length * 2 : 0;
  const totalRevenue = approvedProducts.reduce((sum, p) => sum + p.price, 0) * 2;
  const designerPayout = totalRevenue * 0.8; // 80% designer share

  // 1. AUTHENTICATION LOGIN CARD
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
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Artisan Portal</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Access designer lounge and upload catalog submissions
          </p>

          <form onSubmit={handleLogin}>
            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label">Artisan Passcode</label>
              <input
                type="password"
                placeholder="Enter password (e.g. designer)"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p style={{ color: '#d9534f', fontSize: '0.85rem', margin: '-1rem 0 1rem 0', textAlign: 'left' }}>{error}</p>}
            
            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.8rem' }}>
              Verify Credentials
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

  // 2. DESIGNER DASHBOARD MAIN PANEL
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="premium-header">
        <div className="header-container">
          <div className="brand-title">
            GDI<span>Artisan Portal</span>
          </div>
          <button 
            className="btn-secondary" 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            onClick={onNavigateHome}
          >
            <Home size={16} />
            Storefront
          </button>
        </div>
      </header>

      <main className="admin-container" style={{ flexGrow: 1 }}>
        
        {/* Revenue Summary cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Landmark size={32} style={{ color: 'var(--accent-gold)' }} />
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 'bold' }}>
                Artisan Net Payouts (80%)
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                ₹{designerPayout.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <CheckCircle size={32} style={{ color: '#28a745' }} />
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 'bold' }}>
                Approved Designs
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                {approvedProducts.length} Items
              </div>
            </div>
          </div>

          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Clock size={32} style={{ color: 'var(--accent-gold)' }} />
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 'bold' }}>
                Pending Review
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                {pendingProducts.length} Items
              </div>
            </div>
          </div>
        </div>

        <div className="admin-grid">
          {/* Submit New Item Form */}
          <div>
            <div className="admin-card">
              <h3 style={{ fontSize: '1.4rem', borderBottom: '1px solid var(--bg-secondary)', paddingBottom: '0.75rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Plus size={20} /> Submit Custom Design
              </h3>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Product Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Indigo Shibori Saree"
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
                  <label className="form-label">Material & Origin *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Handloom Khadi Gujarat"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Requested Catalog Price (INR) *</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="e.g. 8500"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Fabric & Design Details *</label>
                  <textarea
                    className="form-input"
                    rows="3"
                    placeholder="Details about thread counts, hand-block printing methods..."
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
                    placeholder="External link to preview design image"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.8rem' }}>
                  Submit for Admin Review
                </button>
              </form>
            </div>
          </div>

          {/* Submission logs */}
          <div>
            <div className="admin-card" style={{ overflowX: 'auto' }}>
              <h3 style={{ fontSize: '1.4rem', borderBottom: '1px solid var(--bg-secondary)', paddingBottom: '0.75rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileText size={20} /> Submission Portfolio Logs
              </h3>

              {pendingProducts.length === 0 && approvedProducts.length === 0 ? (
                <p style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-secondary)' }}>
                  You haven't submitted any designs yet.
                </p>
              ) : (
                <table className="admin-list-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Origin</th>
                      <th>Review Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Pending Items */}
                    {pendingProducts.map(p => (
                      <tr key={p.id}>
                        <td style={{ fontWeight: '600' }}>{p.title}</td>
                        <td>{p.category}</td>
                        <td>₹{p.price.toLocaleString('en-IN')}</td>
                        <td style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{p.origin}</td>
                        <td>
                          <span style={{ fontSize: '0.8rem', fontWeight: 'bold', padding: '0.2rem 0.5rem', borderRadius: '4px', background: '#ffe8c6', color: '#8f4f00', textTransform: 'uppercase' }}>
                            Pending
                          </span>
                        </td>
                      </tr>
                    ))}
                    {/* Approved Items */}
                    {approvedProducts.map(p => (
                      <tr key={p.id}>
                        <td style={{ fontWeight: '600' }}>{p.title}</td>
                        <td>{p.category}</td>
                        <td>₹{p.price.toLocaleString('en-IN')}</td>
                        <td style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{p.origin}</td>
                        <td>
                          <span style={{ fontSize: '0.8rem', fontWeight: 'bold', padding: '0.2rem 0.5rem', borderRadius: '4px', background: '#d4edda', color: '#155724', textTransform: 'uppercase' }}>
                            Approved
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="footer-designer">
        <p>© 2026 GDI Boutique. Managed securely with <span>Artisan Security Core</span></p>
      </footer>
    </div>
  );
}
