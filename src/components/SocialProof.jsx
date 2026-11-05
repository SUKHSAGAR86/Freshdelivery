import React from 'react';
import { METRICS, TESTIMONIALS } from '../data/mockData';
import { Star, ShieldCheck, Heart } from 'lucide-react';

export default function SocialProof() {
  return (
    <section id="reviews" style={{ paddingTop: '10px' }}>
      <div className="wrap">
        <span className="eyebrow">Trust & Reliability</span>
        <h2>Powering thousands of peaceful mornings across Delhi/NCR.</h2>
        <p className="lead">
          Over 3 years of dependable daily doorstep deliveries across Delhi, Noida, Gurugram, and Ghaziabad.
        </p>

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
          {TESTIMONIALS.map((t) => (
            <div className="card card-lift review-card" key={t.name}>
              <div className="review-stars">
                {[...Array(t.rating)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>

              <p>“{t.quote}”</p>

              <div className="review-author">
                <div className="avatar-circle">{t.name[0]}</div>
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
