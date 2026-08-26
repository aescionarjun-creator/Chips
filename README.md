# 🍟 CrispCraft™ — Premium Artisanal Chips E-Commerce & Admin Platform

CrispCraft is a production-quality, responsive Chips Brand E-Commerce website and Admin Management Suite built with a modern **Premium White Food Brand Theme** featuring warm ivory tones, crispy golden potato accents, and deep charcoal typography.

---

## 🌟 Key Features

### 🛒 1. Storefront Experience
- **Hero Showcase ("CRUNCH INTO HAPPINESS")**: High-resolution artisanal product photography, crunch feature tags, floating badges, and dual primary/secondary action buttons.
- **Synthesized Acoustic Crunch Sound (Web Audio API)**: Realistic kettle chip crunch audio synthesizer with interactive on/off toggle in the navbar.
- **Chip Categories**: Potato Chips, Banana Chips, Masala Chips, Spicy Chips, Premium Gourmet Truffle, and Combo Tasting Flights.
- **Dynamic Weight Selector**: Real-time variant price calculations across 50g, 100g, 200g, and 500g packages.
- **Frequently Bought Together Bundle Builder**: 1-click companion bundle pairings with automatic 10% bundle discounts.
- **Multi-Facet Catalog Filters**: Filter by category, spice meter (Mild to Extreme), price slider (₹40–₹1000), in-stock status, and 5 sorting modes.
- **Slide-Out Cart & Checkout**: Free shipping progress threshold bar, coupon engine (`WELCOME10`, `CRUNCH20`, `FREESHIP`), UPI QR simulation, Card, Netbanking, and COD.
- **Order Success & Real-Time Logistics Tracking**: Itemized receipt, printable invoice, and 6-phase live progress stepper.
- **Crunch Club Loyalty**: Customer rewards portal with Gold Cruncher status, crunch points balance (350 pts = ₹175 credit), and saved addresses.

### 🛠️ 2. Admin Management Suite (`/admin`)
- **Executive KPI Dashboard**: Live revenue analytics, total orders count, average order value (AOV), and low-stock alerts.
- **Interactive Revenue Chart**: Dynamic SVG visualizer of daily sales trends.
- **Product Catalog CRUD**: Add new flavors, manage weight variants and prices, update spice meters, and upload images.
- **Category Manager**: Add, edit, and organize collections with custom banners.
- **Inventory Restock Manager**: Low-stock threshold alerts (< 60 units) with 1-click `+25` / `+100` batch stock replenishment.
- **Order Fulfillment Pipeline**: Update order progress from Confirmed -> Processing -> Packed -> Shipped -> Out for Delivery -> Delivered.
- **Live Banners & Hero Editor**: Modify announcement bar text, homepage headline, subtext, and promotional banners with real-time storefront synchronization.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/aescionarjun-creator/Chips.git

# Navigate into the project folder
cd Chips

# Install dependencies
npm install

# Start local development server
npm run dev
```

The application will be accessible at:
- **Storefront**: `http://localhost:3000/`
- **Admin Control Suite**: `http://localhost:3000/admin`

### Production Build
```bash
npm run build
```

---

## 🛠️ Technology Stack
- **Framework**: React 18 + Vite
- **Styling**: Vanilla CSS Design Tokens (Clean white/ivory theme, zero cluttered frameworks)
- **Icons**: Lucide React
- **Animations & FX**: Canvas-Confetti, Web Audio API Acoustic Synthesizer
- **State Management**: Reactive React Context with `localStorage` persistence

---

## 📄 License
MIT License © 2026 CrispCraft™ Gourmet Snacks.
