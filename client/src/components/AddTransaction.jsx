import React, { useState, useEffect } from "react";
import { getCategoryClass } from "../utils/categoryHelpers";

const categories = [
  "Food",
  "Transportation",
  "Work",
  "Education",
  "Family",
  "Entertainment",
  "Other",
];

function AddTransaction({ addTransaction, onClose, defaultData }) {
  const [title, setTitle] = useState(defaultData?.title || "");
  const [category, setCategory] = useState(defaultData?.category || "");
  const [date, setDate] = useState(defaultData?.date || "");
  const [amount, setAmount] = useState(defaultData?.amount || "");

  useEffect(() => {
    if (defaultData) {
      setTitle(defaultData.title);
      setCategory(defaultData.category);
      setDate(defaultData.date);
      setAmount(defaultData.amount);
    }
  }, [defaultData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !category || !date || !amount) {
      alert("Please fill out all fields.");
      return;
    }

    const newTransaction = {
      title,
      category,
      date,
      amount: parseFloat(amount),
    };

    // If editing, include _id
    if (defaultData?._id) {
      newTransaction._id = defaultData._id;
    }

    addTransaction(newTransaction);

    // Clear form after submission
    setTitle("");
    setCategory("");
    setDate("");
    setAmount("");

    onClose && onClose();
  };

  return (
  <div className="fixed inset-0 flex items-center justify-center bg-blue-100/40 backdrop-blur-sm z-50">
    <div className="bg-white w-full max-w-md rounded-xl shadow-xl p-6 border border-blue-200">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4 text-center">
        {defaultData ? "Edit Transaction" : "Add Transaction"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 text-blue-700 font-medium">Title</label>
          <input
            type="text"
            placeholder="Enter transaction title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none"
          />
        </div>

        <div>
          <label className="block mb-1 text-blue-700 font-medium">Category</label>
          <div className="relative">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full appearance-none px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none"
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {category && (
              <span
                className={`absolute right-2 top-2 px-2 py-1 text-xs rounded-full ${getCategoryClass(
                  category
                )}`}
              >
                {category}
              </span>
            )}
          </div>
        </div>

        <div>
          <label className="block mb-1 text-blue-700 font-medium">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none"
          />
        </div>

        <div>
          <label className="block mb-1 text-blue-700 font-medium">Amount</label>
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-300 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold shadow transition"
        >
          {defaultData ? "Update" : "Add"} Transaction
        </button>
      </form>

      <button
        className="mt-4 w-full bg-gray-100 hover:bg-gray-200 text-blue-600 py-2 rounded-lg font-medium shadow-sm transition"
        onClick={onClose}
      >
        Cancel
      </button>
    </div>
  </div>
);

}

export default AddTransaction;
