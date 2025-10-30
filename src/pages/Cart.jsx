import React from 'react';
import { useCart } from '../lib/CartContext.jsx';
import { Link, useNavigate } from 'react-router-dom';

export default function Cart() {
  const { items, total, remove, updateQty, clear } = useCart();
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {items.length === 0 ? (
        <div className="bg-white border rounded p-6">
          <p className="text-gray-600 mb-4">Your cart is empty.</p>
          <Link to="/" className="text-blue-600">Browse events</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white border rounded p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-gray-600">Price: ${item.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-700">Qty</label>
                <input
                  type="number"
                  min={1}
                  value={item.qty}
                  onChange={(e) => updateQty(item.id, Number(e.target.value))}
                  className="w-16 border rounded px-2 py-1"
                />
                <button onClick={() => remove(item.id)} className="text-red-600 hover:underline">Remove</button>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between bg-white border rounded p-4">
            <p className="font-semibold">Total: ${total.toFixed(2)}</p>
            <div className="flex gap-3">
              <button onClick={clear} className="px-4 py-2 border rounded">Clear Cart</button>
              <button onClick={() => navigate('/checkout')} className="px-4 py-2 bg-blue-600 text-white rounded">Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}