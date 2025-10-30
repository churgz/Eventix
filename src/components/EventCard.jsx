import React from 'react';
import { Link } from 'react-router-dom';

function EventCard({ event }) {
  return (
    <div className="border border-gray-300 rounded-md p-4 flex items-start gap-4">
      <img src={event.image} alt={event.title} className="w-24 h-24 object-cover rounded" />
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{event.title}</h3>
        <p className="text-sm text-gray-600">Type: {event.eventType}</p>
        <p className="text-sm text-gray-600 mb-2">Date: {event.date}</p>
        <Link className="text-blue-600 hover:text-blue-500" to={`/event/${event.id}`}>
          View Details
        </Link>
      </div>
    </div>
  );
}

export default EventCard;
