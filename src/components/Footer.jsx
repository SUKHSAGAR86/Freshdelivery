import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer({ onOpenVendorModal }) {
  return (
    <footer className="main-footer">
      <div className="wrap footer-wrap">
        <a className="logo" href="#top" style={{ fontSize: '20px' }}>
          <div className="logo-badge" style={{ width: '30px', height: '30px', fontSize: '16px' }}>
            R
          </div>
          <span>FreshDelivery</span>
        </a>

        <div className="footer-nav">
          <a href="#how-it-works">About Us</a>
          <a
            href="#vendor"
            onClick={(e) => {
              e.preventDefault();
              if (onOpenVendorModal) onOpenVendorModal();
            }}
          >
            Partner as a Vendor
          </a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#help">Help & FAQs</a>
        </div>

        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
          © 2026 FreshDelivery Technologies Pvt Ltd. Crafted with <Heart size={14} color="#e53e3e" fill="#e53e3e" /> for Delhi/NCR.
        </span>
      </div>
    </footer>
  );
}
