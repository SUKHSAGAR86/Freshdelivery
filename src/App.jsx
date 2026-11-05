import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import BasketCalculator from './components/BasketCalculator';
import Features from './components/Features';
import SocialProof from './components/SocialProof';
import DownloadCTA from './components/DownloadCTA';
import Footer from './components/Footer';
import DownloadModal from './components/DownloadModal';
import VendorModal from './components/VendorModal';
import Toast from './components/Toast';

export default function App() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [vendorModalOpen, setVendorModalOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState('Dwarka, New Delhi');
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handlePincodeFound = (area) => {
    setSelectedArea(area);
  };

  const scrollToPincode = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="FreshDelivery-app">
      {/* Navbar with Sticky blur */}
      <Navbar
        onOpenDownload={() => setDownloadModalOpen(true)}
        onOpenPincode={scrollToPincode}
        selectedArea={selectedArea}
      />

      <main>
        {/* Hero with live delivery timer */}
        <Hero onOpenDownload={() => setDownloadModalOpen(true)} />

        {/* 3 Steps + Pincode Checker */}
        <HowItWorks
          onPincodeFound={handlePincodeFound}
          showToast={showToast}
        />

        {/* Interactive Basket Calculator */}
        <BasketCalculator
          onOpenDownload={() => setDownloadModalOpen(true)}
          showToast={showToast}
        />

        {/* 6 Key Features */}
        <Features />

        {/* Metrics & Testimonials */}
        <SocialProof />

        {/* CTA Download Banner with SMS Sender */}
        <DownloadCTA
          onOpenDownload={() => setDownloadModalOpen(true)}
          showToast={showToast}
        />
      </main>

      {/* Footer */}
      <Footer onOpenVendorModal={() => setVendorModalOpen(true)} />

      {/* App Download Modal */}
      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />

      {/* Vendor Onboarding Modal */}
      <VendorModal
        isOpen={vendorModalOpen}
        onClose={() => setVendorModalOpen(false)}
        showToast={showToast}
      />

      {/* Interactive Toast Notifications */}
      <Toast message={toastMessage} />
    </div>
  );
}
