import React from 'react';
import { Link } from 'react-router-dom';

export default function HomeHeader() {
  return (
    <div className="fixed top-3 left-3 z-50">
      <Link
        to="/"
        aria-label="Home"
        className="p-2 rounded hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          className="w-7 h-7 text-gray-800"
        >
          <path
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 9.75L12 3l9 6.75M4.5 10.5V21h6v-6h3v6h6V10.5"
          />
        </svg>
      </Link>
    </div>
  );
}