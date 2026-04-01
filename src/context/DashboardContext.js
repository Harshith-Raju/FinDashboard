import React, { createContext, useState, useEffect, useContext } from 'react';
import { initialTransactions } from '../data/mockData';

const DashboardContext = createContext();

export const useDashboard = () => {
  return useContext(DashboardContext);
};

export const DashboardProvider = ({ children }) => {
  // State
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('fin-transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });
  
  const [role, setRole] = useState(() => {
    return localStorage.getItem('fin-role') || 'viewer';
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('fin-theme') || 'light';
  });

  // Effects
  useEffect(() => {
    localStorage.setItem('fin-transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('fin-role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('fin-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
    }
  }, [theme]);

  // Actions
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const changeRole = (newRole) => {
    setRole(newRole);
  };

  const addTransaction = (transaction) => {
    if (role !== 'admin') return;
    setTransactions(prev => [...prev, { ...transaction, id: Date.now().toString() }]);
  };

  const deleteTransaction = (id) => {
    if (role !== 'admin') return;
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const value = {
    transactions,
    role,
    theme,
    toggleTheme,
    changeRole,
    addTransaction,
    deleteTransaction
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};
