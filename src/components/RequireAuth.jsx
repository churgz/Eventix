import React from 'react';
import { useAuth } from '../lib/AuthContext.jsx';
import { Link } from 'react-router-dom';

export default function RequireAuth({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <p className="text-gray-700">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-3">Sign in required</h1>
        <p className="text-gray-700 mb-4">Please log in to access this page.</p>
        <div className="flex gap-3">
          <Link to="/login" className="px-4 py-2 bg-blue-600 text-white rounded">Log In</Link>
          <Link to="/signup" className="px-4 py-2 bg-gray-700 text-white rounded">Sign Up</Link>
        </div>
      </div>
    );
  }

  return children;
}