import React, { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';
const AUDITOR_BASE = import.meta.env.VITE_AUDITOR_BASE || 'http://localhost:8003';

export default function NeuronPrimeDashboard() {
  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="font-semibold mb-2">NeuronPrime Dashboard Placeholder</h2>
      <p>This component will show validator/audit data once APIs are live.</p>
      <p><strong>API Base:</strong> {API_BASE}</p>
      <p><strong>Auditor Base:</strong> {AUDITOR_BASE}</p>
    </div>
  );
}