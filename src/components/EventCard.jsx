import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../lib/CartContext.jsx';
import { useAuth } from '../lib/AuthContext.jsx';
import { isEventFavorited, toggleFavorite } from '../lib/favoritesApi.js';

function EventCard({ event }) {
  const { add } = useCart();
  const { user } = useAuth();
  const [isFavorited, setIsFavorited] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const price = typeof event.price === 'number' ? event.price : 49.0;

  useEffect(() => {
    if (user && event.id) {
      checkFavoriteStatus();
    }
  }, [user, event.id]);

  const checkFavoriteStatus = async () => {
    const { data } = await isEventFavorited(event.id);
    setIsFavorited(data);
  };

  const handleToggleFavorite = async () => {
    if (!user) return;
    
    setFavoriteLoading(true);
    const { error } = await toggleFavorite(event.id);
    if (!error) {
      setIsFavorited(!isFavorited);
    }
    setFavoriteLoading(false);
  };

  return (
    <div className="border border-gray-300 rounded-md p-4 flex items-start gap-4">
      <img src={event.image} alt={event.title} className="w-24 h-24 object-cover rounded" />
      <div className="flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold">{event.title}</h3>
          {user && (
            <button
              onClick={handleToggleFavorite}
              disabled={favoriteLoading}
              className={`p-1 rounded transition-colors ${
                isFavorited 
                  ? 'text-red-500 hover:text-red-600' 
                  : 'text-gray-400 hover:text-red-500'
              } ${favoriteLoading ? 'opacity-50' : ''}`}
              title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
            >
              ♥
            </button>
          )}
        </div>
        <p className="text-sm text-gray-600">Type: {event.eventType}</p>
        <p className="text-sm text-gray-600">Date: {event.date}</p>
        <p className="text-sm text-gray-800 mb-2">Price: ${price.toFixed(2)}</p>
        <div className="flex items-center gap-3">
          <Link className="text-blue-600 hover:text-blue-500" to={`/event/${event.id}`}>
            View Details
          </Link>
          <button
            type="button"
            onClick={() => add({ id: event.id, title: event.title, price })}
            className="text-sm px-3 py-1 border rounded hover:bg-gray-50"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
