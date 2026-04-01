import React from 'react';
import { Home, ListOrdered, BarChart3 } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: <Home size={20} /> },
    { id: 'transactions', label: 'Transactions', icon: <ListOrdered size={20} /> },
    { id: 'insights', label: 'Insights & Reports', icon: <BarChart3 size={20} /> }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--primary)' }}>
        <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          $
        </div>
        FinDash
      </div>
      
      <nav className="sidebar-nav" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              color: activeTab === item.id ? 'var(--primary)' : 'var(--text-secondary)',
              backgroundColor: activeTab === item.id ? 'var(--primary-bg)' : 'transparent',
              fontWeight: activeTab === item.id ? '600' : '500',
              textAlign: 'left',
              width: '100%',
              transition: 'background-color 0.2s'
            }}
          >
            {item.icon}
            <span>{item.label === 'Insights & Reports' ? 'Insights' : item.label === 'Dashboard Overview' ? 'Dashboard' : item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer" style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        © 2026 FinDash Platform
      </div>
    </div>
  );
};

export default Sidebar;
