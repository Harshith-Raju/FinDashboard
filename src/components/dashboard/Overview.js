import React from 'react';
import { Card } from '../ui';
import { useDashboard } from '../../context/DashboardContext';
import { calculateSummary, getSpendingByCategory, getBalanceTrend } from '../../data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const Overview = () => {
  const { transactions } = useDashboard();
  
  const { totalIncome, totalExpense, balance } = calculateSummary(transactions);
  const spendingData = getSpendingByCategory(transactions);
  const trendData = getBalanceTrend(transactions);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}>
      {/* Summary Cards */}
      <div className="grid grid-cols-3">
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="text-secondary text-sm">Total Balance</div>
              <div className="text-h1" style={{ marginTop: '0.25rem' }}>${balance.toLocaleString()}</div>
            </div>
            <div style={{ backgroundColor: 'var(--primary-bg)', padding: '0.75rem', borderRadius: '50%', color: 'var(--primary)' }}>
              <DollarSign size={24} />
            </div>
          </div>
        </Card>
        
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="text-secondary text-sm">Total Income</div>
              <div className="text-h1" style={{ marginTop: '0.25rem' }}>${totalIncome.toLocaleString()}</div>
            </div>
            <div style={{ backgroundColor: 'var(--success-bg)', padding: '0.75rem', borderRadius: '50%', color: 'var(--success)' }}>
              <TrendingUp size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="text-secondary text-sm">Total Expenses</div>
              <div className="text-h1" style={{ marginTop: '0.25rem' }}>${totalExpense.toLocaleString()}</div>
            </div>
            <div style={{ backgroundColor: 'var(--danger-bg)', padding: '0.75rem', borderRadius: '50%', color: 'var(--danger)' }}>
              <TrendingDown size={24} />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Layer */}
      <div className="grid grid-cols-2">
        <Card title="Balance Trend" className="chart-card">
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={12} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                />
                <Line type="monotone" dataKey="balance" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Spending Breakdown" className="chart-card">
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={spendingData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {spendingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', color: 'var(--text-primary)', borderRadius: 'var(--radius-md)' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      
      {/* Recent Transactions Snippet */}
      <Card title="Recent Activity">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(-5).reverse().map(t => (
                <tr key={t.id}>
                  <td>{new Date(t.date).toLocaleDateString()}</td>
                  <td style={{ fontWeight: '500' }}>{t.description}</td>
                  <td><span style={{ fontSize: '0.875rem', padding: '0.25rem 0.5rem', backgroundColor: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-sm)' }}>{t.category}</span></td>
                  <td style={{ color: t.type === 'income' ? 'var(--success)' : 'var(--text-primary)' }}>
                    {t.type === 'income' ? '+' : '-'}${Math.abs(t.amount)}
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '2rem' }}>No recent activity.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Overview;
