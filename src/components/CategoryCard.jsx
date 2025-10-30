import React from 'react';

function CategoryCard({ title, subtitle, emoji = '🏆', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md hover:border-gray-300 transition-all p-5 flex items-start gap-4"
    >
      <div className="text-2xl" aria-hidden>
        {emoji}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {subtitle && (
          <p className="mt-1 text-sm text-gray-600">{subtitle}</p>
        )}
      </div>
    </button>
  );
}

export default CategoryCard;