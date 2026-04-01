export const initialTransactions = [
  { id: '1', date: '2026-03-25', amount: 3500, category: 'Salary', type: 'income', description: 'Tech Corp Salary' },
  { id: '2', date: '2026-03-28', amount: -150, category: 'Groceries', type: 'expense', description: 'Whole Foods' },
  { id: '3', date: '2026-03-29', amount: -60, category: 'Utilities', type: 'expense', description: 'Internet Bill' },
  { id: '4', date: '2026-03-30', amount: -200, category: 'Entertainment', type: 'expense', description: 'Concert Tickets' },
  { id: '5', date: '2026-03-31', amount: -50, category: 'Food', type: 'expense', description: 'Restaurant' },
  { id: '6', date: '2026-04-01', amount: 500, category: 'Freelance', type: 'income', description: 'Web Design Project' },
  { id: '7', date: '2026-04-02', amount: -1200, category: 'Housing', type: 'expense', description: 'Monthly Rent' },
];

export const calculateSummary = (transactions) => {
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + Math.abs(curr.amount), 0);
  const balance = totalIncome - totalExpense;
  return { totalIncome, totalExpense, balance };
};

export const getSpendingByCategory = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const grouped = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + Math.abs(curr.amount);
    return acc;
  }, {});
  
  return Object.keys(grouped).map(key => ({
    name: key,
    value: grouped[key]
  })).sort((a, b) => b.value - a.value);
};

export const getBalanceTrend = (transactions) => {
  let currentBalance = 0;
  // Sort chronologically
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  
  return sorted.map(t => {
    currentBalance += t.amount; // amount is negative for expenses
    return {
      date: new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      balance: currentBalance
    };
  });
};
