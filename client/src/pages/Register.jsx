import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import authimg from '../assets/login.png';

function Register() {
  const [formData, setFormData] = useState({
    FullName: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.id]: e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await API.post("/auth/register", formData);

      if (response.data.success) {
        localStorage.setItem("token", response.data.token);
        navigate("/dashboard");
      }if (response.data.success) {
        console.log(response.data)
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        navigate("/dashboard");
      }

    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      {/* Left Side */}
      <div className="flex flex-col justify-center items-center flex-1 bg-gray-50 px-6 py-12">
        <div className="text-3xl font-bold text-blue-600 mb-8">
          MyMoney Tracker
        </div>

        <div className="bg-white shadow-md rounded-xl w-full max-w-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Create Account
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="FullName" className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                id="FullName"
                type="text"
                placeholder="Enter your full name"
                value={formData.FullName}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="your.email@student.edu.et"
                value={formData.email}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-md shadow-md transition"
            >
              Register
            </button>

            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 hover:underline font-medium">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Right Side (Optional) */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-blue-100 to-blue-200 items-center justify-center p-6">
        <img
          src={ authimg }
          alt="Finance illustration"
          className="max-w-[90%] object-contain"
        />
      </div>
    </div>
  );
}

export default Register;
