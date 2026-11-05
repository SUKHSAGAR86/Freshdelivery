import React, { useState } from 'react';
import StoreButtons from './StoreButtons';
import { Send, CheckCircle2, Smartphone } from 'lucide-react';

const CTA_BG = 'https://images.unsplash.com/photo-1506617564039-2f3b650b7010?w=1400&h=500&fit=crop&q=80';

export default function DownloadCTA({ onOpenDownload, showToast }) {
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  const handleSendLink = (e) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      if (showToast) showToast('Please enter a valid 10-digit mobile number');
      return;
    }
    setSent(true);
    if (showToast) showToast(`✓ Download link sent to +91 ${phone}!`);
    setTimeout(() => {
      setSent(false);
      setPhone('');
    }, 4000);
  };

  return (
    <section id="download" style={{ paddingTop: '10px' }}>
      <div className="wrap">
        <div className="cta-banner" style={{ backgroundImage: `url(${CTA_BG})` }}>
          <div className="cta-banner-overlay">
            <h2>Secure tomorrow morning's fresh supply tonight.</h2>
            <p>
              Download the FreshDelivery app, set up your daily basket, and place your order before 11:00 PM. We will deliver everything fresh by 7:00 AM.
            </p>

            <StoreButtons onDownloadClick={onOpenDownload} whiteTheme={true} />

            {/* Quick SMS Link Box */}
            <form onSubmit={handleSendLink} className="sms-input-wrap">
              <input
                type="tel"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter mobile number for SMS download link"
                className="sms-input"
              />
              <button
                type="submit"
                className="btn sm"
                style={{
                  background: sent ? '#2fa06a' : '#16241c',
                  color: '#fff',
                  borderRadius: '11px',
                  padding: '8px 16px',
                  whiteSpace: 'nowrap',
                }}
              >
                {sent ? (
                  <>
                    <CheckCircle2 size={16} /> Link Sent!
                  </>
                ) : (
                  <>
                    <Send size={15} /> Send App Link
                  </>
                )}
              </button>
            </form>

            <div style={{ marginTop: '16px', fontSize: '13px', opacity: 0.85, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <Smartphone size={15} />
              <span>Available for both iOS and Android devices</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
