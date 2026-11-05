import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Menu, X, MapPin, Download } from 'lucide-react';

export default function Navbar({ onOpenDownload, onOpenPincode, selectedArea }) {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "#how-it-works", label: "How It Works" },
    { href: "#basket", label: "Basket Calculator" },
    { href: "#features", label: "Why FreshDelivery" },
    { href: "#reviews", label: "Customer Reviews" },
  ];

  return (
    <nav className="navbar">
      <div className="wrap nav-wrap">
        <a className="logo" href="#top">
          <div className="logo-badge">FD</div>
          <span>FreshDelivery</span>
        </a>

        {/* Desktop Links */}
        <div className="nav-links">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Action buttons */}
        <div className="nav-actions">
          {/* Quick Area / Pincode Pill */}
          <button
            onClick={onOpenPincode}
            className="btn ghost sm"
            style={{ display: 'none', mdDisplay: 'inline-flex', padding: '6px 12px', fontSize: '13px' }}
            title="Choose your delivery area"
          >
            <MapPin size={14} color="var(--pri)" />
            <span>{selectedArea ? selectedArea.split(',')[0] : 'Raipur Chhattisgarh'}</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            aria-label="Toggle dark/light theme"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Download App CTA */}
          <button
            onClick={onOpenDownload}
            className="btn sm"
            style={{ display: 'none', smDisplay: 'inline-flex' }}
          >
            <Download size={15} />
            <span>Download App</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            background: 'var(--surf)',
            borderBottom: '1px solid var(--line)',
            padding: '16px 20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '8px', borderBottom: '1px solid var(--line)' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--mute)' }}>Deliver to:</span>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPincode();
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--pri)',
                fontWeight: 700,
                fontSize: '14px',
              }}
            >
              <MapPin size={15} />
              <span>{selectedArea || 'Dwarka, Delhi 110075'}</span>
            </button>
          </div>

          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: 'var(--ink)',
                padding: '8px 0',
              }}
            >
              {item.label}
            </a>
          ))}

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenDownload();
            }}
            className="btn"
            style={{ width: '100%', justifyContent: 'center', marginTop: '6px' }}
          >
            <Download size={16} />
            <span>Download App</span>
          </button>
        </div>
      )}
    </nav>
  );
}
