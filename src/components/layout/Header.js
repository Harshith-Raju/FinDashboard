import React from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Sun, Moon, User } from 'lucide-react';

const Header = () => {
  const { role, changeRole, theme, toggleTheme } = useDashboard();

  return (
    <header className="header">
      <div className="text-h2">Finance Dashboard</div>
      
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button onClick={toggleTheme} className="btn btn-outline" style={{ padding: '0.5rem', borderRadius: '50%' }} title="Toggle Theme">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--bg-surface-hover)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-md)' }}>
          <User size={18} className="text-secondary" />
          <select 
            value={role} 
            onChange={(e) => changeRole(e.target.value)}
            className="select"
            style={{ width: 'auto', border: 'none', backgroundColor: 'transparent', padding: '0', cursor: 'pointer' }}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;
