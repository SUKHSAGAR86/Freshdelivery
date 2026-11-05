import React, { useState, useEffect } from 'react';
import { Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';

const pad = (n) => String(n).padStart(2, '0');

export default function DeliveryCard() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate 11:00 PM cutoff today
  const cut = new Date(now);
  cut.setHours(23, 0, 0, 0);

  const before = now < cut;
  const target = before ? cut : new Date(cut.getTime() + 864e5);
  const left = Math.max(0, Math.floor((target - now) / 1000));

  const hours = Math.floor(left / 3600);
  const minutes = Math.floor((left % 3600) / 60);
  const seconds = left % 60;

  // Delivery date display
  const deliveryDate = new Date(now);
  deliveryDate.setDate(deliveryDate.getDate() + (before ? 1 : 2));
  const dateFormatted = deliveryDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="card deliv-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <span className="live-badge">
          <span className="pulse-dot" />
          <span>Your Next Delivery</span>
        </span>
        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--pri)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <ShieldCheck size={16} /> 100% On-Time Guarantee
        </span>
      </div>

      <h3>{before ? 'Tomorrow by 7:00 AM' : 'Day after tomorrow by 7:00 AM'}</h3>
      <p className="day">{dateFormatted} · right at your doorstep</p>

      <p style={{ margin: '0 0 10px', fontSize: '14px', fontWeight: 700, color: 'var(--ink)' }}>
        {before ? 'Order before 11:00 PM cutoff to receive delivery tomorrow:' : 'Today\'s cutoff passed. Next delivery scheduled for:'}
      </p>

      <div className="countdown-box">
        <div className="countdown-unit">
          <b>{pad(hours)}</b>
          <small>Hours</small>
        </div>
        <div className="countdown-unit">
          <b>{pad(minutes)}</b>
          <small>Minutes</small>
        </div>
        <div className="countdown-unit">
          <b style={{ color: 'var(--pri)' }}>{pad(seconds)}</b>
          <small>Seconds</small>
        </div>
      </div>

      <div className="timeline">
        <div>
          <b>11:00 PM</b>
          <span>Order Cutoff</span>
        </div>
        <div style={{ textAlign: 'center' }}>
          <b>5:00 AM</b>
          <span>Vendor Packing</span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <b style={{ color: 'var(--pri)', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
            7:00 AM <CheckCircle2 size={14} />
          </b>
          <span>Doorstep Drop</span>
        </div>
      </div>
    </div>
  );
}
