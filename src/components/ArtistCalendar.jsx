import React from 'react';

function ArtistCalendar({ artist, events = [] }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
      <div className="flex items-start gap-4 mb-4">
        <div className="text-2xl" aria-hidden>🎵</div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{artist?.name}</h3>
          {artist?.genre && (
            <p className="mt-1 text-sm text-gray-600">{artist.genre}</p>
          )}
        </div>
      </div>

      {events.length === 0 ? (
        <p className="text-sm text-gray-500">No scheduled events.</p>
      ) : (
        <ul className="space-y-2">
          {events.map((ev) => (
            <li key={ev.id} className="flex items-center justify-between bg-gray-50 rounded-md px-3 py-2">
              <span className="text-sm text-gray-800">{ev.date}</span>
              <span className="text-sm text-gray-600">{ev.location}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ArtistCalendar;