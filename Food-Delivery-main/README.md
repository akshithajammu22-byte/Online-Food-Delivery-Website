# QuickBite - Online Food Delivery Website

QuickBite is a modern, full-stack food delivery application built with React, Node.js, and Express. It features a complete ordering flow, user authentication, and a unique **Local File Database** system for instant setup without needing MongoDB.

## ✨ Features

- **Full Ordering Flow**: Sign In -> Menu Browse -> Add to Cart -> Address Selection -> Multi-Method Payment -> Order Tracking.
- **Premium UI**: Clean, responsive dashboard focused on food selection with vibrant accents.
- **Instant Local DB**: Uses a custom JSON-based database for persistence. No external database setup required!
- **Mock Payment System**: Integrated Card, PhonePe, and QR Scan simulation for a professional checkout experience.
- **Rebranded Experience**: Custom branding with Indian Rupee (₹) currency support.
- **Admin Dashboard**: Manage dishes and track orders (separate admin panel included).

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Online-Food-Delivery-Website.git
   cd Online-Food-Delivery-Website
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` folder:
   ```env
   JWT_SECRET=supersecret123
   SALT=10
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

## 🛠️ Usage

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run server
   ```

2. **Start the Frontend**
   ```bash
   cd ../frontend
   npm run dev
   ```

3. **Visit the app** at [http://localhost:5173](http://localhost:5173).

## 📄 License
This project is open-source and available under the MIT License.
