# FreshDelivery – Morning Grocery & Milk Subscription Landing Page (React.js)

A modern, highly responsive, and user-friendly landing page for **FreshDelivery** built with **React.js**, **Vite**, and **Lucide Icons**.

## 🚀 Key Features

1. **Live Next-Delivery Countdown Timer**:
   - Calculates the dynamic 11:00 PM cutoff time in real-time.
   - Shows live countdown in Hours, Minutes, and Seconds.
   - Dynamically updates delivery day ("Kal subah 7:00 baje tak" or "Parso subah...") and 3-step visual delivery timeline.

2. **Interactive Basket Cost Calculator**:
   - Live monthly & daily cost calculation with formatted Indian Rupee (`₹`).
   - Category filtering (All, Dairy, Vegetables, Bakery & Eggs).
   - Instant quantity increment/decrement (`+` / `−`), preset button ("Family Preset"), and Reset functionality.
   - Celebratory confetti animation upon clicking *"Ye basket app mein banayein"*.

3. **Neighborhood Pincode Availability Checker**:
   - Real-time pincode search with auto-sanitization.
   - Displays number of local verified vendors nearby and estimated early morning drop time (e.g. 6:30 AM).
   - Quick-select buttons for top Delhi/NCR locations (Dwarka, Rohini, Saket, Noida, Indirapuram, Gurgaon).

4. **Dark Mode & Light Mode Support**:
   - Integrated `ThemeContext` with auto system preference detection.
   - Theme toggle button in Navbar with `localStorage` persistence.
   - Beautiful CSS variable palette tailored for high-contrast accessibility.

5. **User-Friendly Mobile-First Responsive Design**:
   - Glassmorphic sticky navbar with responsive hamburger drawer for smartphones and tablets.
   - Touch-friendly tap targets and smooth scrolling navigation.
   - Modern App Store & Google Play download badges with phone SMS link sender.
   - Modal dialogs for App Download (with QR code) and Local Vendor Onboarding ("Vendor ban kar judein").

## 🛠️ Tech Stack & Libraries
- **React 18** (Components, Hooks: `useState`, `useEffect`, `useContext`)
- **Vite** (Ultra-fast development server & production bundler)
- **Lucide React** (Clean, accessible, lightweight SVG icons)
- **Canvas Confetti** (Interactive micro-interactions)
- **Vanilla CSS3** (Custom properties, dark mode, responsive fluid typography with `clamp()`, grid & flexbox layouts)

## 💻 How to Run

### 1. Start Development Server
```bash
cd D:\Projects\FreshDelivery-landing
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build for Production
```bash
npm run build
```
Production assets are generated in the `dist/` directory.

### 3. Preview Production Build
```bash
npm run preview
```
