import React, { useState } from 'react';
import { useAuth } from '../lib/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const { signUp, error } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const { error } = await signUp(form.name, form.email, form.password, 'customer');
    setSubmitting(false);
    if (!error) navigate('/');
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Sign Up</h1>
      {error && <div className="mb-3 p-2 rounded bg-red-50 text-red-700 border border-red-200">{error}</div>}
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="Name" required />
        <input name="email" value={form.email} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="Email" type="email" required />
        <input name="password" value={form.password} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="Password" type="password" required />
        {/* Customer-only signup. For admin signup, use Admin Dashboard links. */}
        <button disabled={submitting} className="w-full px-4 py-2 bg-blue-600 text-white rounded">{submitting ? 'Creating...' : 'Create Account'}</button>
      </form>
    </div>
  );
}