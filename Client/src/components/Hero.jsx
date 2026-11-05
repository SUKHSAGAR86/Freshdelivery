import React from 'react';
import StoreButtons from './StoreButtons';
import DeliveryCard from './DeliveryCard';
import { Check, Sparkles, Star } from 'lucide-react';

const HERO_PRODUCTS = [
  { img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=120&h=120&fit=crop&q=80', label: 'Fresh Milk' },
  { img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=120&h=120&fit=crop&q=80', label: 'Vegetables' },
  { img: 'https://static.vecteezy.com/system/resources/previews/078/113/242/non_2x/fresh-farm-eggs-brown-and-white-assortment-free-photo.jpg', label: 'Brown Eggs' },
  { img: 'https://facts.net/wp-content/uploads/2023/05/paneer-cheese.jpeg', label: 'Fresh Paneer' },
];

export default function Hero({ onOpenDownload }) {
  return (
    <header className="hero" id="top">
      {/* Floating product image strip */}
      <div className="hero-product-strip">
        {HERO_PRODUCTS.map((p) => (
          <div className="hero-product-pill" key={p.label}>
            <img src={p.img} alt={p.label} />
            <span>{p.label}</span>
          </div>
        ))}
      </div>

      <div className="wrap hgrid">
        <div>
          <span className="eyebrow">
            <Sparkles size={14} /> Serving Raipur Chhattisgarh
          </span>

          <h1 className="hero-title">
            Daily by 7:00 AM, <em>fresh milk &amp; vegetables</em> right at your doorstep.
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

          {/* Social proof mini strip */}
          <div className="hero-social-mini">
            <div className="hero-avatars">
              {[
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=36&h=36&fit=crop&q=80',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=36&h=36&fit=crop&q=80',
                'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=36&h=36&fit=crop&q=80',
              ].map((src, i) => (
                <img key={i} src={src} alt="customer" style={{ marginLeft: i === 0 ? 0 : '-10px' }} />
              ))}
            </div>
            <div>
              <div className="hero-stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#f5a524" color="#f5a524" />)}
              </div>
              <span>25,000+ happy families</span>
            </div>
          </div>
        </div>

        <div>
          <DeliveryCard />
          {/* Product showcase below card */}
          <div className="hero-img-mosaic">
            <img src="https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200&h=140&fit=crop&q=80" alt="Fresh dairy products" />
            <img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&h=140&fit=crop&q=80" alt="Fresh vegetables" />
          </div>
        </div>
      </div>
    </header>
  );
}
