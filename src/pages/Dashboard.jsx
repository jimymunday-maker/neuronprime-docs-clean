import React from 'react';
import NeuronPrimeDashboard from '../components/NeuronPrimeDashboard';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">NeuronPrime Testnet Dashboard</h1>
        <NeuronPrimeDashboard />
      </div>
    </div>
  );
}