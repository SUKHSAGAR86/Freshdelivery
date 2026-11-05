import React from 'react';
import { FEATURES } from '../data/mockData';

export default function Features() {
  return (
    <section id="features">
      <div className="wrap">
        <span className="eyebrow">Why FreshDelivery</span>
        <h2>Your mornings, made completely effortless.</h2>
        <p className="lead">
          Leave early morning grocery panic behind and start each day with calm confidence and fresh family essentials.
        </p>

        <div className="features-grid">
          {FEATURES.map((item) => (
            <div className="card card-lift feat-card" key={item.title}>
              <div className="feat-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
