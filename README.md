# 🚀 Crypto Dash

A modern, responsive cryptocurrency dashboard built with **React** and **Vite** that fetches and displays real-time market data from the CoinGecko API.

---

## ✨ Features

- **Live Market Data:** Displays top cryptocurrencies with current prices, market caps, and 24h price changes.
- **Search & Filter:** Instantly filter coins by name or symbol.
- **Sorting & Limits:** Sort options and customizable page limits for viewing cryptocurrency rankings.
- **Interactive Charts:** Detailed coin views featuring historical charts powered by `Chart.js` and `react-chartjs-2`.
- **Modern UI / UX:** Fully responsive dark mode interface designed with custom CSS Flexbox and Grid layouts.

---

## 🛠️ Tech Stack

- **Frontend Library:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Routing:** React Router
- **Charts:** Chart.js & react-chartjs-2
- **Data Source:** CoinGecko API

---

## 📦 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/rtaylor02/crypto-dash.git
   cd crypto-dash
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the **project root** and add your API URL:
   ```env
   VITE_API_URL=https://api.coingecko.com/api/v3/coins/markets?vs_currency=gbp
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`.

---

## 📜 Available Scripts

- `npm run dev` — Starts the local Vite development server.
- `npm run build` — Bundles the app for production in the `dist` folder.
- `npm run preview` — Locally preview the production build.
- `npm run lint` — Runs `oxlint` for code quality checks.
