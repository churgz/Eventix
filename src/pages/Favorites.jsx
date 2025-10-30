import React, { useState, useEffect } from 'react';
import { getUserFavorites, removeFromFavorites } from '../lib/favoritesApi.js';
import { useAuth } from '../lib/AuthContext.jsx';
import { Link } from 'react-router-dom';

export default function Favorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadFavorites();
  }, [user]);

  const loadFavorites = async () => {
    if (!user) {
      setFavorites([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const { data, error } = await getUserFavorites();
    if (error) {
      setError('Failed to load favorites');
      console.error('Favorites error:', error);
    } else {
      setFavorites(data || []);
    }
    setLoading(false);
  };

  const handleRemoveFavorite = async (eventId) => {
    const { error } = await removeFromFavorites(eventId);
    if (error) {
      console.error('Remove favorite error:', error);
    } else {
      setFavorites(prev => prev.filter(fav => fav.event_id !== eventId));
    }
  };

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">My Favorites</h1>
        <p className="text-gray-600">Please <Link to="/login" className="text-blue-600 hover:underline">log in</Link> to view your favorite events.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">My Favorites</h1>
        <p className="text-gray-600">Loading your favorites...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">My Favorites</h1>
        <p className="text-red-600">{error}</p>
        <button onClick={loadFavorites} className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">My Favorites</h1>
      
      {favorites.length === 0 ? (
        <p className="text-gray-600">You haven't favorited any events yet. <Link to="/" className="text-blue-600 hover:underline">Browse events</Link> to add some!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((favorite) => {
            const event = favorite.events;
            if (!event) return null;
            
            return (
              <div key={favorite.id} className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                {event.image && (
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{event.title}</h3>
                  <p className="text-gray-600 text-sm mb-1">{event.eventType}</p>
                  <p className="text-gray-600 text-sm mb-1">{event.date}</p>
                  <p className="text-gray-600 text-sm mb-2">{event.location}</p>
                  {event.price && (
                    <p className="text-green-600 font-semibold mb-3">${event.price}</p>
                  )}
                  <div className="flex gap-2">
                    <Link 
                      to={`/event/${event.id}`}
                      className="flex-1 px-3 py-2 bg-blue-600 text-white text-center rounded hover:bg-blue-700 transition-colors"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleRemoveFavorite(event.id)}
                      className="px-3 py-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
                      title="Remove from favorites"
                    >
                      ♥
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}