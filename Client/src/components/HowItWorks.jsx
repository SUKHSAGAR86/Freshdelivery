import React, { useState } from 'react';
import { STEPS, VERIFIED_PINCODES } from '../data/mockData';
import { Search, MapPin, CheckCircle, Store, Clock } from 'lucide-react';

const STEP_IMAGES = [
  'https://img.freepik.com/premium-vector/hand-holds-smartphone-with-city-map-gps-navigator-smartphone-screen-mobile-navigation-concept-vector-illustration_276184-129.jpg', // choose area
  'https://th.bing.com/th/id/OIP.l5V_B0HO1tJdTbZB-mFLxwHaFj?w=249&h=187&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3', // basket
  'https://smallbizclub.com/wp-content/uploads/2020/12/bigstock-Delivery-Company-Worker-Holdin-348001876.jpg', // delivery
];

export default function HowItWorks({ onPincodeFound, showToast }) {
  const [inputPincode, setInputPincode] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    const cleanPin = inputPincode.trim();
    if (!cleanPin) return;

    const match = VERIFIED_PINCODES.find((p) => p.pincode === cleanPin);
    setHasSearched(true);
    if (match) {
      setSearchResult(match);
      if (onPincodeFound) onPincodeFound(match.area);
      if (showToast) showToast(`✓ 7 AM delivery is live in ${match.area}!`);
    } else {
      setSearchResult({
        pincode: cleanPin,
        area: "Raipur Chhattisgarh Region",
        activeVendors: 12,
        eta: "Daily by 6:45 AM",
        custom: true
      });
      if (showToast) showToast(`✓ Services are active for pincode ${cleanPin}!`);
    }
  };

  const handleQuickSelect = (p) => {
    setInputPincode(p.pincode);
    setHasSearched(true);
    setSearchResult(p);
    if (onPincodeFound) onPincodeFound(p.area);
    if (showToast) showToast(`✓ ${p.area} selected`);
  };

  return (
    <section id="how-it-works">
      <div className="wrap">
        <span className="eyebrow">How It Works</span>
        <h2>Just 3 Simple Steps.</h2>
        <p className="lead">Setup takes under 2 minutes. After that, your morning essentials arrive automatically.</p>

        {/* 3 Steps Grid with images */}
        <div className="steps-grid">
          {STEPS.map((s, idx) => (
            <div className="card card-lift step-card" key={s.step}>
              <div className="step-img-wrap">
                <img src={STEP_IMAGES[idx]} alt={s.title} className="step-img" />
                <div className="step-number-over">{s.step}</div>
              </div>
              <div className="step-body">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="step-tip">
                  <CheckCircle size={15} />
                  <span>{s.tip}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Pincode Availability Checker */}
        <div className="pincode-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <MapPin size={22} color="var(--pri)" />
            <h3 style={{ fontSize: '20px', margin: 0 }}>Check Delivery Availability in Your Neighborhood</h3>
          </div>
          <p style={{ color: 'var(--mute)', fontSize: '14px', margin: '6px 0 0' }}>
            Enter your pincode to see active local vendors delivering fresh produce and milk in your area.
          </p>

          <form onSubmit={handleSearch} className="pincode-form">
            <input
              type="text"
              maxLength={6}
              value={inputPincode}
              onChange={(e) => setInputPincode(e.target.value.replace(/\D/g, ''))}
              placeholder="Enter 6-digit pincode (e.g. 492010)"
              className="pincode-input"
            />
            <button type="submit" className="btn sm">
              <Search size={16} />
              <span>Check Availability</span>
            </button>
          </form>

          {/* Quick Select Popular Pincodes */}
          <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--mute)' }}>Popular hubs:</span>
            {VERIFIED_PINCODES.slice(0, 4).map((p) => (
              <button
                key={p.pincode}
                onClick={() => handleQuickSelect(p)}
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  background: 'var(--soft)',
                  color: 'var(--pri2)',
                  padding: '4px 10px',
                  borderRadius: '8px',
                  border: '1px solid color-mix(in srgb, var(--pri) 15%, transparent)',
                }}
              >
                {p.area.split(',')[0]} ({p.pincode})
              </button>
            ))}
          </div>

          {/* Search result display */}
          {hasSearched && searchResult && (
            <div
              style={{
                marginTop: '18px',
                padding: '16px',
                borderRadius: '14px',
                background: 'var(--soft)',
                border: '1px solid color-mix(in srgb, var(--pri) 30%, transparent)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <b style={{ color: 'var(--pri)', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle size={18} /> Delivery is Active: {searchResult.area}
                </b>
                <span style={{ fontSize: '13px', color: 'var(--mute)', display: 'block', marginTop: '2px' }}>
                  Pincode: {searchResult.pincode} · Guaranteed doorstep drop daily before 7:00 AM
                </span>
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Store size={15} color="var(--pri)" /> {searchResult.activeVendors} Active Vendors
                </span>
                <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={15} color="var(--pri)" /> {searchResult.eta}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
