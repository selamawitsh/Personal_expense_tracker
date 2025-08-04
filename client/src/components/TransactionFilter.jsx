import React, { useState } from "react";

const categories = [
  "All Categories",
  "Food",
  "Transportation",
  "Work",
  "Education",
  "Family",
  "Entertainment",
  "Other",
];

const TransactionFilter = ({ originalTransactions, onFilter, onClear }) => {
  const [type, setType] = useState("All");
  const [category, setCategory] = useState("All Categories");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const handleApplyFilters = () => {
    let filtered = originalTransactions;

    if (type !== "All") {
      filtered = filtered.filter((t) =>
        type === "Income" ? t.amount > 0 : t.amount < 0
      );
    }

    if (category !== "All Categories") {
      filtered = filtered.filter((t) => t.category === category);
    }

    if (dateFrom) {
      filtered = filtered.filter((t) => new Date(t.date) >= new Date(dateFrom));
    }

    if (dateTo) {
      filtered = filtered.filter((t) => new Date(t.date) <= new Date(dateTo));
    }

    onFilter(filtered);
  };

  const handleClear = () => {
    setType("All");
    setCategory("All Categories");
    setDateFrom("");
    setDateTo("");
    onClear && onClear();
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow overflow-x-auto">
      <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
        {/* Type */}
        <div className="flex flex-col text-sm">
          <label className="text-blue-700 mb-1 font-medium">Type</label>
          <div className="flex space-x-1">
            {["All", "Income", "Expense"].map((item) => (
              <button
                key={item}
                onClick={() => setType(item)}
                className={`px-3 py-1 rounded-md border text-xs ${
                  type === item
                    ? "bg-blue-500 text-white"
                    : "bg-white text-blue-500 border-blue-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div className="flex flex-col text-sm">
          <label className="text-blue-700 mb-1 font-medium">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-blue-300 rounded-md px-2 py-1 text-sm"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Date From */}
        <div className="flex flex-col text-sm">
          <label className="text-blue-700 mb-1 font-medium">Date From</label>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="border border-blue-300 rounded-md px-2 py-1 text-sm"
          />
        </div>

        {/* Date To */}
        <div className="flex flex-col text-sm">
          <label className="text-blue-700 mb-1 font-medium">Date To</label>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="border border-blue-300 rounded-md px-2 py-1 text-sm"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-1">
          <button
            onClick={handleApplyFilters}
            className="bg-blue-600 text-white text-sm px-3 py-1 rounded-md hover:bg-blue-700 transition"
          >
            Apply
          </button>
          <button
            onClick={handleClear}
            className="bg-gray-200 text-blue-600 text-sm px-3 py-1 rounded-md hover:bg-gray-300 transition"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionFilter;
