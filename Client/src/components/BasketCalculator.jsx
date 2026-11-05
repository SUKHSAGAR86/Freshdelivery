import React, { useState } from 'react';
import { INITIAL_ITEMS, CATEGORIES } from '../data/mockData';
import confetti from 'canvas-confetti';
import { Check, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

export default function BasketCalculator({ onOpenDownload, showToast }) {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [activeCategory, setActiveCategory] = useState('all');

  const updateQuantity = (id, delta) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextQty = Math.max(0, Math.min(9, item.q + delta));
          return { ...item, q: nextQty };
        }
        return item;
      })
    );
  };

  const resetBasket = () => {
    setItems(INITIAL_ITEMS);
    if (showToast) showToast('Basket reset to defaults');
  };

  const applyFamilyPreset = () => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === 'doodh') return { ...item, q: 2 };
        if (item.id === 'bread') return { ...item, q: 1 };
        if (item.id === 'ande') return { ...item, q: 1 };
        if (item.id === 'dahi') return { ...item, q: 1 };
        if (item.id === 'sabzi') return { ...item, q: 1 };
        return { ...item, q: 0 };
      })
    );
    if (showToast) showToast('✨ Family Basket preset applied!');
  };

  const filteredItems = items.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const dailyTotal = items.reduce((sum, item) => sum + item.p * item.q, 0);
  const monthlyTotal = dailyTotal * 30;

  const fmt = (n) => '₹' + n.toLocaleString('en-IN');

  const handleCheckoutClick = (e) => {
    e.preventDefault();
    try {
      confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.7 }
      });
    } catch (err) {
      // ignore if confetti blocked
    }
    if (onOpenDownload) {
      onOpenDownload();
    }
  };

  return (
    <section id="basket" style={{ background: 'var(--soft)' }}>
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="eyebrow">Build Your Daily Basket</span>
            <h2>Customize your items &amp; view your monthly budget.</h2>
            <p className="lead">
              Tap + and − to adjust daily quantities. Your estimated 30-day bill calculates instantly with zero hidden fees.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={applyFamilyPreset}
              className="btn ghost sm"
              style={{ fontSize: '13px' }}
              title="Standard 4-person family setup"
            >
              <Sparkles size={14} color="var(--acc)" />
              <span>Family Preset</span>
            </button>
            <button
              onClick={resetBasket}
              className="btn ghost sm"
              style={{ fontSize: '13px' }}
              title="Reset items"
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="basket-categories" style={{ marginTop: '28px' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Basket Layout: Items list + Sticky Summary */}
        <div className="basket-grid">
          <div className="card items-list">
            {filteredItems.map((item) => (
              <div className="basket-row" key={item.id}>
                {/* Real food image */}
                <div className="item-img-wrap">
                  <img src={item.img} alt={item.n} className="item-real-img" />
                </div>
                <div className="item-info">
                  <b>{item.n}</b>
                  <small>
                    {item.u} · {fmt(item.p)} / day
                  </small>
                  <span className="item-desc">{item.desc}</span>
                </div>
                <div className="qty-control">
                  <button
                    aria-label={`Reduce quantity of ${item.n}`}
                    onClick={() => updateQuantity(item.id, -1)}
                    disabled={item.q === 0}
                    style={{ opacity: item.q === 0 ? 0.4 : 1 }}
                  >
                    −
                  </button>
                  <span>{item.q}</span>
                  <button
                    aria-label={`Increase quantity of ${item.n}`}
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sticky Summary Card */}
          <div className="summary-card">
            <small>Estimated Bill (30 Days)</small>
            <div className="big-number">{fmt(monthlyTotal)}</div>
            <small style={{ display: 'block', minHeight: '22px' }}>
              {dailyTotal > 0
                ? `${fmt(dailyTotal)} / day · Single consolidated bill at month-end`
                : 'Select items on the left to calculate your total'}
            </small>

            <ul>
              <li>
                <Check size={18} /> Free delivery on baskets over ₹300/month
              </li>
              <li>
                <Check size={18} /> Vacation or away? 1-tap pause anytime
              </li>
              <li>
                <Check size={18} /> Zero charges deducted for paused days
              </li>
            </ul>

            <button onClick={handleCheckoutClick} className="btn white">
              <span>Create this basket in app</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
