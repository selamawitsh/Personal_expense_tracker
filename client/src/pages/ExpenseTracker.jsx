import React, { useState, useEffect } from "react";
import AddTransaction from "../components/AddTransaction";
import TransactionFilter from "../components/TransactionFilter";
import { getCategoryClass } from "../utils/categoryHelpers";
import API from "../services/api";
import Navbar from "../components/Navbar.jsx";


function ExpenseTracker() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [transactionToEdit, setTransactionToEdit] = useState(null);
  const [showFilter, setShowFilter] = useState(false);

  // Load transactions
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await API.get("/transactions");
        setTransactions(response.data);
        setFilteredTransactions(response.data);
      } catch (error) {
        console.error("Failed to fetch transactions:", error);
      }
    };

    fetchTransactions();
  }, []);

  // Add transaction
  const handleAddTransaction = async (newTransaction) => {
    try {
      const response = await API.post(
        "/transactions/add-transaction",
        newTransaction
      );
      const updated = [...transactions, response.data];
      setTransactions(updated);
      setFilteredTransactions(updated);
    } catch (error) {
      console.error("Failed to add transaction:", error.message);
    }
  };

  // Update transaction
  const handleUpdateTransaction = async (updatedTransaction) => {
    try {
      const response = await API.put(
        `/transactions/update-transaction/${updatedTransaction._id}`,
        updatedTransaction
      );
      const updatedList = transactions.map((t) =>
        t._id === response.data._id ? response.data : t
      );
      setTransactions(updatedList);
      setFilteredTransactions(updatedList);
      setTransactionToEdit(null);
    } catch (error) {
      console.error("Failed to update transaction:", error);
    }
  };

  // Delete transaction
  const handleDeleteTransaction = async (transactionId) => {
    try {
      await API.delete(`/transactions/delete-transaction/${transactionId}`);
      const updated = transactions.filter((t) => t._id !== transactionId);
      setTransactions(updated);
      setFilteredTransactions(updated);
    } catch (error) {
      console.error("Failed to delete transaction:", error);
    }
  };

  return (
    <><Navbar
     isAuthenticated={true} 
    onLogout={() => {
      localStorage.removeItem("token");
      window.location.reload();
    }}
    />
     <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-blue-100 p-6">
      <div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-2xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-semibold text-blue-700">
            Your Transactions
          </h3>
          <div className="space-x-2">
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition cursor-pointer"
            >
              Add Transaction
            </button>
            <button
              onClick={() => setShowFilter((prev) => !prev)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition cursor-pointer"
            >
              {showFilter ? "Hide Filter" : "Filter Transactions"}
            </button>
          </div>
        </div>

        {/* Filter Section */}
        {showFilter && (
          <TransactionFilter
            originalTransactions={transactions}
            onFilter={(filteredData) => setFilteredTransactions(filteredData)}
            onClear={() => setFilteredTransactions(transactions)}
          />
        )}

        {/* Transactions Table */}
        <div className="overflow-x-auto rounded-lg">
          <table className="min-w-full text-sm text-left border border-gray-200">
            <thead className="bg-blue-100 text-blue-800 font-semibold">
              <tr>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction) => {
                const formattedDate = new Date(transaction.date).toLocaleDateString(
                  "en-US",
                  {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  }
                );

                return (
                  <tr
                    key={transaction._id}
                    className="border-b hover:bg-blue-50 transition"
                  >
                    <td className="py-2 px-4 font-medium text-gray-700">
                      <b>{transaction.title}</b>
                    </td>
                    <td className="py-2 px-4">
                      <span
                        className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getCategoryClass(
                          transaction.category
                        )}`}
                      >
                        {transaction.category}
                      </span>
                    </td>
                    <td className="py-2 px-4 text-gray-600">{formattedDate}</td>
                    <td
                      className={`py-2 px-4 font-bold ${
                        transaction.amount < 0
                          ? "text-red-500"
                          : "text-green-600"
                      }`}
                    >
                      {transaction.amount < 0
                        ? `- ${Math.abs(transaction.amount).toFixed(2)} Birr`
                        : `+ ${transaction.amount.toFixed(2)} Birr`}
                    </td>
                    <td className="py-2 px-4 space-x-2">
                      <button
                        onClick={() => setTransactionToEdit(transaction)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteTransaction(transaction._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Add Transaction Form */}
        {showForm && (
          <AddTransaction
            addTransaction={(newData) => {
              handleAddTransaction(newData);
              setShowForm(false);
            }}
            onClose={() => setShowForm(false)}
          />
        )}

        {/* Edit Transaction Form */}
        {transactionToEdit && (
          <AddTransaction
            addTransaction={(updatedData) => {
              handleUpdateTransaction({
                ...updatedData,
                _id: transactionToEdit._id,
              });
            }}
            onClose={() => setTransactionToEdit(null)}
            defaultData={transactionToEdit}
          />
        )}
      </div>
    </div>
    </>
   
  );
}

export default ExpenseTracker;
