import React, { useMemo } from 'react';
import { Card } from '../ui';
import { useDashboard } from '../../context/DashboardContext';
import { getSpendingByCategory } from '../../data/mockData';
import { AlertTriangle, TrendingUp, TrendingDown, Target } from 'lucide-react';

const Insights = () => {
  const { transactions } = useDashboard();

  const insights = useMemo(() => {
    if (transactions.length === 0) return null;

    const data = {
      highestCategory: '',
      highestCategoryAmount: 0,
      totalIncome: 0,
      totalExpense: 0,
      monthlyComparison: 'stable',
      savingsRate: 0
    };

    const categories = getSpendingByCategory(transactions);
    if (categories.length > 0) {
      data.highestCategory = categories[0].name;
      data.highestCategoryAmount = categories[0].value;
    }

    data.totalIncome = transactions.filter(t => t.type === 'income').reduce((a, c) => a + c.amount, 0);
    data.totalExpense = transactions.filter(t => t.type === 'expense').reduce((a, c) => a + Math.abs(c.amount), 0);

    // Simple Monthly comparison heuristic (mocked for simplicity, assuming all data is recent)
    // If expense > income -> negative trend
    if (data.totalExpense > data.totalIncome) {
      data.monthlyComparison = 'negative';
    } else if (data.totalIncome > data.totalExpense * 1.2) {
      data.monthlyComparison = 'positive';
    }

    if (data.totalIncome > 0) {
      data.savingsRate = (((data.totalIncome - data.totalExpense) / data.totalIncome) * 100).toFixed(1);
    }

    return data;
  }, [transactions]);

  if (!insights) {
    return (
      <div>
        <h2 className="text-h2" style={{ marginBottom: 'var(--spacing-lg)' }}>Financial Insights</h2>
        <Card><p>Not enough data to generate insights.</p></Card>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
      <h2 className="text-h2">Financial Insights</h2>
      
      <div className="grid grid-cols-2">
        <Card>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ backgroundColor: 'var(--primary-bg)', padding: '1rem', borderRadius: '50%', color: 'var(--primary)' }}>
              <Target size={28} />
            </div>
            <div>
              <h3 className="text-lg" style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Top Spending Category</h3>
              <p className="text-secondary" style={{ marginBottom: '1rem' }}>
                You've spent the most on <strong>{insights.highestCategory}</strong>, 
                totaling <strong style={{ color: 'var(--text-primary)' }}>${insights.highestCategoryAmount.toLocaleString()}</strong>.
              </p>
              {insights.highestCategory === 'Housing' && (
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <AlertTriangle size={16} color="var(--warning)" /> Ensure this stays below 30% of your income.
                </div>
              )}
            </div>
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ backgroundColor: insights.monthlyComparison === 'positive' ? 'var(--success-bg)' : 'var(--danger-bg)', padding: '1rem', borderRadius: '50%', color: insights.monthlyComparison === 'positive' ? 'var(--success)' : 'var(--danger)' }}>
              {insights.monthlyComparison === 'positive' ? <TrendingUp size={28} /> : <TrendingDown size={28} />}
            </div>
            <div>
              <h3 className="text-lg" style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Cash Flow Analysis</h3>
              <p className="text-secondary" style={{ marginBottom: '1rem' }}>
                {insights.monthlyComparison === 'positive' 
                  ? "Great job! Your income comfortably exceeds your expenses."
                  : insights.monthlyComparison === 'negative'
                  ? "Warning: Your expenses are outpacing your income in the recorded period."
                  : "Your cash flow is stable, with income and expenses roughly matching."}
              </p>
              <div style={{ fontSize: '0.875rem', fontWeight: '500' }}>
                Current Savings Rate: {insights.savingsRate > 0 ? <span style={{ color: 'var(--success)' }}>{insights.savingsRate}%</span> : <span style={{ color: 'var(--danger)' }}>0%</span>}
              </div>
            </div>
          </div>
        </Card>
      </div>

    </div>
  );
};

export default Insights;
