import React from 'react';
import StoreButtons from './StoreButtons';
import DeliveryCard from './DeliveryCard';
import { Check, Sparkles } from 'lucide-react';

export default function Hero({ onOpenDownload }) {
  return (
    <header className="hero" id="top">
      <div className="wrap hgrid">
        <div>
          <span className="eyebrow">
            <Sparkles size={14} /> Serving Raipur Chhattisgarh
          </span>

          <h1 className="hero-title">
            Daily by 7:00 AM, <em>fresh milk & vegetables</em> right at your doorstep.
          </h1>

          <p className="lead">
            Subscribe to daily morning essentials from verified neighborhood vendors you trust. Enjoy a single consolidated monthly bill and pause deliveries anytime with one tap.
          </p>

          <StoreButtons onDownloadClick={onOpenDownload} />

          <div className="perks">
            <span className="perk-item">
              <Check size={16} /> Free to download
            </span>
            <span className="perk-item">
              <Check size={16} /> 1-tap pause anytime
            </span>
            <span className="perk-item">
              <Check size={16} /> Single monthly UPI bill
            </span>
          </div>
        </div>

        <div>
          <DeliveryCard />
        </div>
      </div>
    </header>
  );
}
