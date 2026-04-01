import React, { useState } from 'react';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Overview from './components/dashboard/Overview';
import Transactions from './components/transactions/Transactions';
import Insights from './components/insights/Insights';
import { DashboardProvider } from './context/DashboardContext';

const AppContent = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-content">
        <Header />
        <main className="page-content fade-in">
          {activeTab === 'dashboard' && <Overview />}
          {activeTab === 'transactions' && <Transactions />}
          {activeTab === 'insights' && <Insights />}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <DashboardProvider>
      <AppContent />
    </DashboardProvider>
  );
}

export default App;
