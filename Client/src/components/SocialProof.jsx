import React from 'react';
import { METRICS, TESTIMONIALS } from '../data/mockData';
import { Star, Quote } from 'lucide-react';

const TESTIMONIAL_IMGS = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=56&h=56&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=56&h=56&fit=crop&q=80',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=56&h=56&fit=crop&q=80',
];

const TRUST_BANNER = 'https://images.unsplash.com/photo-1593113630400-ea4288922559?w=1200&h=240&fit=crop&q=80';

export default function SocialProof() {
  return (
    <section id="reviews" className="social-proof-section">
      {/* Trust banner image */}
      <div className="trust-banner-wrap">
        <img src={TRUST_BANNER} alt="Happy family receiving fresh delivery" className="trust-banner-img" />
        <div className="trust-banner-overlay">
          <span className="eyebrow" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}>
            Trust &amp; Reliability
          </span>
          <h2 style={{ color: '#fff', marginTop: 12, marginBottom: 0 }}>
            Powering thousands of peaceful mornings across Raipur.
          </h2>
        </div>
      </div>

      <div className="wrap">
        {/* 4 Metric counters */}
        <div className="metrics-grid">
          {METRICS.map((m) => (
            <div className="card card-lift metric-card" key={m.label}>
              <b>{m.value}</b>
              <span>{m.label}</span>
              <small>{m.note}</small>
            </div>
          ))}
        </div>

        {/* 3 Customer Testimonials */}
        <div className="reviews-grid">
          {TESTIMONIALS.map((t, idx) => (
            <div className="card card-lift review-card" key={t.name}>
              <Quote size={28} className="review-quote-icon" />

              <div className="review-stars">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#f5a524" color="#f5a524" />
                ))}
              </div>

              <p>"{t.quote}"</p>

              <div className="review-author">
                <img
                  src={TESTIMONIAL_IMGS[idx]}
                  alt={t.name}
                  className="avatar-img"
                />
                <div>
                  <b>{t.name}</b>
                  <span>{t.location}</span>
                  <small style={{ display: 'block', color: 'var(--pri)', fontSize: '12px', fontWeight: 600 }}>
                    {t.tag}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
