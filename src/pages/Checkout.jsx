import React, { useState } from 'react';
import { useCart } from '../lib/CartContext.jsx';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext.jsx';
import { supabase } from '../lib/supabaseClient.js';

export default function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    card: '',
    address: '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!items.length) return;

    // If logged in, record order in Supabase; otherwise fallback to local.
    let dbError = null;
    if (user) {
      try {
        const { data: orderData, error: orderErr } = await supabase
          .from('orders')
          .insert({ user_id: user.id, total, status: 'paid' })
          .select()
          .single();
        if (orderErr) throw orderErr;
        const orderId = orderData.id;
        const itemsPayload = items.map((i) => ({
          order_id: orderId,
          event_id: i.id,
          quantity: i.qty,
          unit_price: i.price,
        }));
        const { error: itemsErr } = await supabase.from('order_items').insert(itemsPayload);
        if (itemsErr) throw itemsErr;
      } catch (err) {
        dbError = err.message || String(err);
      }
    }

    clear();
    navigate('/mybookings', { state: { message: dbError ? `Purchase successful locally. DB save failed: ${dbError}` : 'Purchase successful! Your tickets are booked.' } });
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      {items.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white border rounded p-4">
            <h2 className="text-xl font-semibold mb-4">Payment Details</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" className="w-full border rounded px-3 py-2" required />
              <input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" className="w-full border rounded px-3 py-2" required />
              <input name="address" value={form.address} onChange={handleChange} placeholder="Billing Address" className="w-full border rounded px-3 py-2" required />
              <input name="card" value={form.card} onChange={handleChange} placeholder="Card Number" className="w-full border rounded px-3 py-2" required />
              <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Pay ${total.toFixed(2)}</button>
            </form>
          </div>
          <div className="bg-white border rounded p-4">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <ul className="space-y-2">
              {items.map((i) => (
                <li key={i.id} className="flex justify-between">
                  <span>{i.title} x {i.qty}</span>
                  <span>${(i.price * i.qty).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t pt-2 flex justify-between font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}