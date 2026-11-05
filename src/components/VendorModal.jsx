import React, { useState } from 'react';
import { X, CheckCircle, Store } from 'lucide-react';

export default function VendorModal({ isOpen, onClose, showToast }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    area: '',
    businessType: 'milk',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || formData.phone.length < 10) {
      if (showToast) showToast('Please enter your full name and a valid 10-digit mobile number');
      return;
    }
    setSubmitted(true);
    if (showToast) showToast('Vendor application submitted successfully!');
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'var(--soft)',
                color: 'var(--pri)',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 16px',
              }}
            >
              <CheckCircle size={36} />
            </div>
            <h3 style={{ fontSize: '22px', marginBottom: '8px' }}>Thank You, {formData.name}!</h3>
            <p style={{ color: 'var(--mute)', fontSize: '15px' }}>
              The Rozana Vendor Onboarding Team will contact you within 24 hours at <b>+91 {formData.phone}</b>.
            </p>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: 'var(--soft)',
                  color: 'var(--pri)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Store size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '20px', margin: 0 }}>Partner as a Local Vendor</h3>
                <span style={{ fontSize: '13px', color: 'var(--mute)' }}>Grow your morning delivery business</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: 'var(--ink)' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Ramesh Yadav"
                  className="pincode-input"
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: 'var(--ink)' }}>
                  Mobile Number (WhatsApp)
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                  placeholder="10-digit mobile number"
                  className="pincode-input"
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: 'var(--ink)' }}>
                  Operating Area / Pincode
                </label>
                <input
                  type="text"
                  required
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  placeholder="e.g. Dwarka Sector 7 or 110075"
                  className="pincode-input"
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px', color: 'var(--ink)' }}>
                  What items do you supply?
                </label>
                <select
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  className="pincode-input"
                  style={{ width: '100%' }}
                >
                  <option value="milk">Fresh Milk & Dairy Products</option>
                  <option value="vegetables">Seasonal Vegetables & Fruits</option>
                  <option value="bakery">Bakery & Farm Eggs</option>
                  <option value="all">Complete Daily Essentials</option>
                </select>
              </div>

              <button type="submit" className="btn" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
                Submit Partner Application
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
