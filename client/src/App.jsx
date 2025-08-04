import React from 'react'
import { Routes, Route } from "react-router-dom";
import Register from './pages/Register';
import Login from './pages/Login';
import ExpenseTracker from './pages/ExpenseTracker';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import Landing from './pages/Landing';

function App() {
  return (
    <>
    <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path='/dashboard' element={<Dashboard/>} />
        <Route path='/add-transaction' element={<ExpenseTracker/>}/>
        <Route path='/report' element={<Reports/>}/>
        
      </Routes>
    </>
  )
}

export default App
