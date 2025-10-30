import React from 'react';
import { useLocation } from 'react-router-dom';

export default function MyBookings() {
  const location = useLocation();
  const message = location.state?.message;
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">My Bookings</h1>
      {message && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded">
          {message}
        </div>
      )}
      <p className="text-gray-700">You don’t have any bookings yet.</p>
    </div>
  );
}