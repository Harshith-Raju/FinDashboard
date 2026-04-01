import React, { useState, useMemo } from 'react';
import { Card, Button, Badge } from '../ui';
import { useDashboard } from '../../context/DashboardContext';
import { Search, Plus, Filter, Trash2 } from 'lucide-react';

const Transactions = () => {
  const { transactions, role, addTransaction, deleteTransaction } = useDashboard();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all', 'income', 'expense'

  // Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: '',
    type: 'expense',
    date: new Date().toISOString().split('T')[0]
  });

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => filterType === 'all' ? true : t.type === filterType)
      .filter(t => t.description.toLowerCase().includes(searchTerm.toLowerCase()) || t.category.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, searchTerm, filterType]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount || !formData.category) return;
    
    addTransaction({
      ...formData,
      amount: formData.type === 'expense' ? -Math.abs(Number(formData.amount)) : Math.abs(Number(formData.amount))
    });
    
    setShowAddForm(false);
    setFormData({ description: '', amount: '', category: '', type: 'expense', date: new Date().toISOString().split('T')[0] });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 className="text-h2">Transactions History</h2>
        {role === 'admin' && (
          <Button onClick={() => setShowAddForm(!showAddForm)}>
            <Plus size={18} />
            Add Transaction
          </Button>
        )}
      </div>

      {showAddForm && role === 'admin' && (
        <Card title="New Transaction" className="fade-in">
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ flex: '1 1 200px' }}>
              <label className="text-sm text-secondary" style={{ display: 'block', marginBottom: '0.25rem' }}>Type</label>
              <select className="select" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div style={{ flex: '1 1 200px' }}>
              <label className="text-sm text-secondary" style={{ display: 'block', marginBottom: '0.25rem' }}>Description</label>
              <input type="text" className="input" placeholder="e.g. Grocery Store" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
            </div>
            <div style={{ flex: '1 1 150px' }}>
              <label className="text-sm text-secondary" style={{ display: 'block', marginBottom: '0.25rem' }}>Amount</label>
              <input type="number" className="input" placeholder="0.00" min="0.01" step="0.01" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} required />
            </div>
            <div style={{ flex: '1 1 150px' }}>
              <label className="text-sm text-secondary" style={{ display: 'block', marginBottom: '0.25rem' }}>Date</label>
              <input type="date" className="input" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required />
            </div>
            <div style={{ flex: '1 1 150px' }}>
              <label className="text-sm text-secondary" style={{ display: 'block', marginBottom: '0.25rem' }}>Category</label>
              <input type="text" className="input" placeholder="e.g. Food" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required />
            </div>
            <div>
              <Button type="submit" style={{ padding: '0.625rem 1.5rem' }}>Save</Button>
            </div>
          </form>
        </Card>
      )}

      <Card>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flexGrow: 1, maxWidth: '400px' }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              className="input" 
              placeholder="Search by description or category..." 
              style={{ paddingLeft: '2.5rem' }}
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--bg-surface-hover)', padding: '0.25rem', borderRadius: 'var(--radius-md)' }}>
            <Filter size={16} className="text-secondary" style={{ marginLeft: '0.5rem' }} />
            <select 
              value={filterType} 
              onChange={e => setFilterType(e.target.value)}
              className="select"
              style={{ border: 'none', backgroundColor: 'transparent', width: 'auto' }}
            >
              <option value="all">All Types</option>
              <option value="income">Income Only</option>
              <option value="expense">Expense Only</option>
            </select>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                {role === 'admin' && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map(t => (
                <tr key={t.id}>
                  <td>{new Date(t.date).toLocaleDateString()}</td>
                  <td style={{ fontWeight: '500' }}>{t.description}</td>
                  <td><span style={{ fontSize: '0.875rem', padding: '0.25rem 0.5rem', backgroundColor: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-sm)' }}>{t.category}</span></td>
                  <td>
                    <Badge variant={t.type === 'income' ? 'success' : 'primary'}>
                      {t.type}
                    </Badge>
                  </td>
                  <td style={{ color: t.type === 'income' ? 'var(--success)' : 'var(--text-primary)', fontWeight: '600' }}>
                    {t.type === 'income' ? '+' : '-'}${Math.abs(t.amount).toFixed(2)}
                  </td>
                  {role === 'admin' && (
                    <td>
                      <button onClick={() => deleteTransaction(t.id)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', color: 'var(--danger)', borderColor: 'var(--border-color)' }} title="Delete Transaction">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan={role === 'admin' ? "6" : "5"} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    No transactions found. Try adjusting your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Transactions;
