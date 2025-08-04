import React, { useState, useEffect } from "react";
import { getCategoryClass } from "../utils/categoryHelpers";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await API.get("/transactions", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setTransactions(res.data);
  } catch (error) {
    console.log("Error fetching:", error);
  }
};



  const totalIncome = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.amount)
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <>
    <Navbar
     isAuthenticated={true}
    onLogout={() => {
      localStorage.removeItem("token");
      window.location.reload();
    }}
    />
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-blue-700">Expense Tracker</h1>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow-lg rounded-2xl p-4">
          <h3 className="text-gray-500">Income</h3>
          <p className="text-green-600 text-2xl font-semibold">{totalIncome} Birr</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-4">
          <h3 className="text-gray-500">Expenses</h3>
          <p className="text-red-500 text-2xl font-semibold">{Math.abs(totalExpense)}  Birr</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-4">
          <h3 className="text-gray-500">Balance</h3>
          <p className="text-blue-600 text-2xl font-semibold">
            {totalIncome + totalExpense} Birr
          </p>
        </div>
      </div>

      {/* Transaction List */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="min-w-full table-auto">
          <thead className="bg-blue-100">
            <tr>
              <th className="text-left p-4">Title</th>
              <th className="text-left p-4">Category</th>
              <th className="text-left p-4">Date</th>
              <th className="text-left p-4">Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx._id} className="hover:bg-blue-50 transition">
                <td className="p-4">{tx.title}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-white text-sm ${getCategoryClass(tx.category)}`}>
                    {tx.category}
                  </span>
                </td>
                <td className="p-4">{new Date(tx.date).toLocaleDateString()}</td>
               <td className={`p-4 font-semibold ${tx.amount < 0 ? "text-red-500" : "text-green-500"}`}>
                    {tx.amount} Birr
                </td>


              </tr>
            ))}
            {transactions.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
    </>
    
  );
}

export default Dashboard;
