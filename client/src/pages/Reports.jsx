import React, { useEffect, useState } from 'react';
import API from '../services/api.js'
import {
  PieChart, Pie, Cell, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

import Navbar from '../components/Navbar.jsx';

const COLORS = ['#6366f1', '#22c55e', '#fbbf24', '#f472b6', '#a3a3a3', '#4ade80', '#c084fc'];

function getExpensesByCategory(transactions) {
  const categoryMap = {};

  if (!Array.isArray(transactions)) return [];

  transactions.forEach(({ category, amount }) => {
    if (amount < 0) {
      categoryMap[category] = (categoryMap[category] || 0) + Math.abs(amount);
    }
  });

  return Object.entries(categoryMap).map(([name, value]) => ({ name, value }));
}

function getWeeklySpending(transactions) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const weeks = [
    { name: 'Week 1', amount: 0 },
    { name: 'Week 2', amount: 0 },
    { name: 'Week 3', amount: 0 },
    { name: 'Week 4', amount: 0 },
  ];

  transactions.forEach(({ date, amount }) => {
    const d = new Date(date);
    if (d.getFullYear() === year && d.getMonth() === month && amount < 0) {
      const day = d.getDate();
      const weekIndex = day <= 7 ? 0 : day <= 14 ? 1 : day <= 21 ? 2 : 3;
      weeks[weekIndex].amount += Math.abs(amount);
    }
  });

  return weeks;
}

function getSummaryTotals(transactions) {
  let income = 0;
  let expense = 0;

  transactions.forEach(({ amount }) => {
    if (amount > 0) income += amount;
    else expense += Math.abs(amount);
  });

  return {
    income,
    expense,
    balance: income - expense,
  };
}



export default function Reports() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await API.get('/transactions');
        setTransactions(res.data);
      } catch (err) {
        setError('Failed to load transactions.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  if (loading) return <p className="p-8">Loading reports...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  const pieData = getExpensesByCategory(transactions);
  const barData = getWeeklySpending(transactions);
  const { income, expense, balance } = getSummaryTotals(transactions);

  const highestCategory = pieData.length
    ? pieData.reduce((max, c) => (c.value > max.value ? c : max))
    : null;

  return (
    <>
  <Navbar
     isAuthenticated={true} 
    onLogout={() => {
      localStorage.removeItem("token");
      window.location.reload();
    }}
    />

    <div className="bg-gray-50 min-h-screen font-sans p-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Financial Reports</h2>

      <div className="flex flex-col xl:flex-row gap-8">

        {/* Charts Section */}
        <div className="flex flex-col flex-2 gap-8">

          {/* Pie Chart */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-semibold mb-4">Expenses by Category</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-semibold mb-4">Weekly Spending (Current Month)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => `${value.toFixed(2)} Birr`} />
                <Bar dataKey="amount" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary + Insights */}
        <div className="flex flex-col flex-1 gap-6">

          {/* Summary */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-semibold mb-4">Monthly Summary</h3>
            <p className="text-gray-500 mb-6">
              Financial overview for {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}
            </p>
            <div className="flex justify-between mb-3 text-green-600 font-semibold">
              <div className="flex items-center gap-2">⬆️ Income</div>
              <div>{income.toFixed(2)} birr</div>
            </div>
            <div className="flex justify-between mb-3 text-red-500 font-semibold">
              <div className="flex items-center gap-2">⬇️ Expense</div>
              <div>{expense.toFixed(2)} birr</div>
            </div>
            <div className="flex justify-between font-semibold text-indigo-600 text-lg border-t pt-3">
              <div className="flex items-center gap-2">💰 Balance</div>
              <div>{balance.toFixed(2)} birr</div>
            </div>
          </div>

          {/* Insights */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-semibold mb-4">Spending Insights</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-3">
              {highestCategory && (
                <li>
                  <strong>Highest spending category:</strong> {highestCategory.name} (
                  {((highestCategory.value / expense) * 100).toFixed(0)}% of total)
                </li>
              )}
              <li><strong>Spending trend:</strong> 10% increase from last month</li>
              <li><strong>Saving opportunity:</strong> Reduce transportation by 15%</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </>
    
  );
}
