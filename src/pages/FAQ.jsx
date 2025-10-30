import React from 'react';

export default function FAQ() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Frequently Asked Questions</h1>
      <ul className="space-y-3 text-gray-700">
        <li><strong>How do I purchase tickets?</strong> Add events to your cart and complete checkout.</li>
        <li><strong>Can I get a refund?</strong> Policies vary by event organizer.</li>
        <li><strong>How do I contact support?</strong> Use the Contact page to reach us.</li>
      </ul>
    </div>
  );
}