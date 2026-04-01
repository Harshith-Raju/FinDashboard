## Finance Dashboard UI

A clean, minimalist, and responsive frontend finance dashboard built with React.

## Overview
This project is built to demonstrate a modern finance dashboard interface. It is completely frontend-dependent, using seeded mock data and React Context API coupled with LocalStorage for basic state persistence.

The dashboard includes three main sections:
- **Dashboard Overview**: Financial summary cards and dynamic charts showing spending balance and category breakdown.
- **Transactions**: A detailed list of transactions with searching, filtering, and role-based adding/removing of transactions.
- **Insights**: Simple automated recommendations and financial heuristics based on spending data.

## Features
- 🌗 **Dark Mode**: Fully supports an integrated dark mode feature using CSS variables.
- 👥 **Role-Based basic UI**: Switch between "Viewer" and "Admin" in the header. Only Admins can add or delete transactions.
- 📱 **Responsive Design**: Adapts cleanly from full desktop view to mobile devices.
- 💾 **Data Persistence**: Uses `localStorage` to save your latest transactions and preferences.
- 📊 **Visualizations**: Powered by `recharts` for simple and elegant charting.
- 🎨 **Vanilla CSS**: Zero bloated CSS frameworks used. The entire styling system is built from scratch using CSS variables and semantic naming for flexibility.

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher recommended)
- npm or yarn

### Installation
1. Navigate to the dashboard directory:
```bash
cd dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```
The app will open automatically in your browser at `http://localhost:3000`.

## Architecture & State Management
- **State Approach**: The application uses the **React Context API** (`DashboardContext.js`) to provide global access to `transactions`, `role`, and `theme`. This approach is clean and prevents prop drilling.
- **Modularity**: UI components like `Card`, `Button`, and `Badge` are extracted out into a reusable `ui` folder. Layout components and specific dashboard views are neatly separated.
- **Mock Data**: Sample data ensures the application works immediately out-of-the-box.

---
Built as a demonstration of frontend capabilities.
