import React from 'react';

export default function StoreButtons({ onDownloadClick, whiteTheme = false }) {
  return (
    <div className="stores">
      {/* Google Play */}
      <a
        href="#download"
        onClick={(e) => {
          if (onDownloadClick) {
            e.preventDefault();
            onDownloadClick('android');
          }
        }}
        className="store-btn"
        style={
          whiteTheme
            ? { background: '#ffffff', color: '#16241c' }
            : {}
        }
      >
        <span className="icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3.609 1.814L13.792 12 3.61 22.186a2.43 2.43 0 0 1-.22-.976V2.79c0-.36.08-.696.22-.976zm11.24 11.24l2.454-2.454-12.72-7.34 10.266 9.794zm0 1.892L4.583 24.74l12.72-7.34-2.454-2.454zm1.488-1.488l3.415 1.972a1.5 1.5 0 0 0 0-2.596l-3.415-1.972-1.745 1.298 1.745 1.298z"/>
          </svg>
        </span>
        <div>
          <small>DOWNLOAD ON</small>
          <b>Google Play</b>
        </div>
      </a>

      {/* Apple App Store */}
      <a
        href="#download"
        onClick={(e) => {
          if (onDownloadClick) {
            e.preventDefault();
            onDownloadClick('ios');
          }
        }}
        className="store-btn"
        style={
          whiteTheme
            ? { background: '#ffffff', color: '#16241c' }
            : {}
        }
      >
        <span className="icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.06 1.71-.93 2.73 1.01.08 2.02-.48 2.63-1.23z"/>
          </svg>
        </span>
        <div>
          <small>DOWNLOAD ON THE</small>
          <b>App Store</b>
        </div>
      </a>
    </div>
  );
}
