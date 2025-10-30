import React from 'react';

export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <form className="space-y-4">
        <input className="w-full border rounded px-3 py-2" placeholder="Your Name" />
        <input className="w-full border rounded px-3 py-2" placeholder="Your Email" type="email" />
        <textarea className="w-full border rounded px-3 py-2" placeholder="Message" rows={5} />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
      </form>
    </div>
  );
}