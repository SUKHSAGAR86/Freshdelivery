import React from 'react';
import { FEATURES } from '../data/mockData';

const FEATURE_IMAGES = [
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=80&h=80&fit=crop&q=80', // alarm/clock
  'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=80&h=80&fit=crop&q=80', // phone
  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=80&h=80&fit=crop&q=80', // bill
  'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=80&h=80&fit=crop&q=80', // market
  'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=80&h=80&fit=crop&q=80', // delivery
  'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=80&h=80&fit=crop&q=80', // fresh milk
];

// Big banner image for the section background
const FEATURES_BANNER = 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1200&h=320&fit=crop&q=80';

export default function Features() {
  return (
    <section id="features" className="features-section">
      {/* Top full-width image banner */}
      <div className="features-banner-wrap">
        <img
          src={FEATURES_BANNER}
          alt="Fresh produce at market"
          className="features-banner-img"
        />
        <div className="features-banner-overlay">
          <span className="eyebrow" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}>
            Why FreshDelivery
          </span>
          <h2 style={{ color: '#fff', marginTop: 12, marginBottom: 0 }}>
            Your mornings, made completely effortless.
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: 18, marginTop: 10, maxWidth: 560 }}>
            Leave early morning grocery panic behind and start each day with calm confidence and fresh family essentials.
          </p>
        </div>
      </div>

      <div className="wrap">
        <div className="features-grid">
          {FEATURES.map((item, idx) => (
            <div className="card card-lift feat-card" key={item.title}>
              <div className="feat-img-wrap">
                <img
                  src={FEATURE_IMAGES[idx]}
                  alt={item.title}
                  className="feat-bg-img"
                />
                <div className="feat-icon-over">{item.icon}</div>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
