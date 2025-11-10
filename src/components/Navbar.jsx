import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <nav className="bg-white shadow p-4 flex items-center justify-between">
      <div className="text-lg font-semibold">NeuronPrime</div>
      <div className="flex gap-4">
        <Link to="/" className="text-gray-700 hover:text-indigo-600">Home</Link>
        <Link to="/dashboard" className="text-gray-700 hover:text-indigo-600 font-semibold">Dashboard</Link>
      </div>
    </nav>
  )
}