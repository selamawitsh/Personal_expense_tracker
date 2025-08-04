import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 font-sans">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Welcome to MyMoney Tracker</h1>
      <p className="text-lg text-gray-700 mb-8 text-center max-w-xl">
        Track your expenses, manage your budget, and gain insights into your financial habits. Get started now!
      </p>
      <div className="flex gap-6">
        <Link
          to="/login"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold shadow border border-blue-600 hover:bg-blue-50 transition"
        >
          Register
        </Link>
      </div>
    </div>
  );
}