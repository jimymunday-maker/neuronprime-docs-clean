import React from 'react'
import Navbar from './components/Navbar'

export default function App(){
  return (
    <div>
      <Navbar />
      <main className="p-8 max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">NeuronPrime Docs</h1>
        <p className="text-gray-600">Welcome to the NeuronPrime documentation site.</p>
      </main>
    </div>
  )
}