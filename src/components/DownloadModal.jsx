import React from 'react';
import { X, Star, ShieldCheck } from 'lucide-react';
import StoreButtons from './StoreButtons';

export default function DownloadModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: 'var(--pri)',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              fontSize: '28px',
              fontWeight: 900,
              margin: '0 auto 16px',
            }}
          >
            R
          </div>

          <h3 style={{ fontSize: '24px', margin: '0 0 8px' }}>Download the FreshDelivery App</h3>
          <p style={{ color: 'var(--mute)', fontSize: '15px', margin: '0 0 24px' }}>
            Wake up to farm-fresh milk and veggies delivered right to your door daily before 7:00 AM.
          </p>

          {/* QR Code Demo Box */}
          <div
            style={{
              background: 'var(--soft)',
              padding: '20px',
              borderRadius: '16px',
              display: 'inline-block',
              margin: '0 auto 20px',
              border: '1px solid var(--line)',
            }}
          >
            <div
              style={{
                width: '140px',
                height: '140px',
                background: '#ffffff',
                borderRadius: '8px',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto',
                boxShadow: '0 4px 10px rgba(0,0,0,0.06)',
                color: '#16241c',
              }}
            >
              <svg width="120" height="120" viewBox="0 0 29 29" fill="currentColor">
                <path d="M0 0h7v7H0zM2 2v3h3V2zM9 0h1v1H9zM11 0h1v2h-1zM14 0h1v1h-1zM16 0h2v1h-2zM19 0h2v1h-2zM22 0h7v7h-7zM24 2v3h3V2zM0 9h1v2H0zM3 9h1v1H3zM5 9h2v1H5zM8 9h1v1H8zM10 9h2v1h-2zM13 9h2v2h-2zM17 9h1v1h-1zM19 9h1v3h-1zM21 9h1v2h-1zM23 9h3v1h-3zM28 9h1v2h-1zM9 11h1v1H9zM11 11h1v1h-1zM15 11h1v2h-1zM17 11h1v1h-1zM23 11h1v1h-1zM26 11h1v2h-1zM0 13h1v1H0zM2 13h3v1H2zM6 13h1v1H6zM8 13h1v2H8zM11 13h1v1h-1zM21 13h2v2h-2zM24 13h1v1h-1zM27 13h1v2h-1zM1 15h1v1H1zM3 15h1v1H3zM5 15h2v1H5zM9 15h2v1H9zM13 15h1v1h-1zM16 15h2v1h-2zM19 15h1v1h-1zM23 15h2v1h-2zM28 15h1v1h-1zM0 17h1v1H0zM2 17h1v1H2zM4 17h2v1H4zM7 17h2v1H7zM10 17h2v1h-2zM13 17h1v1h-1zM15 17h1v2h-1zM18 17h2v1h-2zM21 17h1v1h-1zM24 17h1v1h-1zM26 17h1v1h-1zM0 22h7v7H0zM2 24v3h3v-3zM9 20h1v1H9zM11 20h2v1h-2zM14 20h1v1h-1zM16 20h1v2h-1zM19 20h1v1h-1zM21 20h2v1h-2zM25 20h2v1h-2zM28 20h1v1h-1zM8 22h2v1H8zM11 22h1v1h-1zM13 22h1v2h-1zM18 22h1v1h-1zM20 22h1v1h-2zM23 22h2v1h-2zM26 22h2v1h-2zM9 24h1v1H9zM12 24h1v2h-1zM15 24h1v2h-1zM17 24h1v1h-1zM20 24h1v1h-1zM22 24h2v1h-2zM25 24h1v1h-1zM27 24h2v1h-2zM8 26h1v1H8zM10 26h1v1h-1zM17 26h2v1h-2zM20 26h1v1h-1zM24 26h1v2h-1zM27 26h1v1h-1zM9 28h1v1H9zM11 28h2v1h-2zM14 28h1v1h-1zM18 28h1v1h-1zM21 28h1v1h-1zM23 28h1v1h-1zM26 28h2v1h-2z"/>
              </svg>
            </div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--mute)', display: 'block', marginTop: '8px' }}>
              Scan with your mobile camera
            </span>
          </div>

          <StoreButtons />

          <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '16px', fontSize: '13px', color: 'var(--mute)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Star size={14} color="var(--acc)" fill="var(--acc)" /> 4.8 Rating
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={14} color="var(--pri)" /> Verified Safe
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
