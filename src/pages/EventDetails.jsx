import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { events } from "../assets/eventsData";
import { useCart } from "../lib/CartContext.jsx";
import { useAuth } from "../lib/AuthContext.jsx";
import { getEvent } from "../lib/eventsApi.js";
import { isEventFavorited, toggleFavorite } from "../lib/favoritesApi.js";

function EventDetails() {
  const { id } = useParams();
  const [eventData, setEventData] = useState(() => events.find(e => e.id === parseInt(id)) || null);
  const [isFavorited, setIsFavorited] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const { add } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    getEvent(id).then(({ data }) => {
      if (!mounted) return;
      if (data) setEventData(data);
    });
    return () => { mounted = false; };
  }, [id]);

  useEffect(() => {
    if (user && id) {
      checkFavoriteStatus();
    }
  }, [user, id]);

  const checkFavoriteStatus = async () => {
    const { data } = await isEventFavorited(id);
    setIsFavorited(data);
  };

  const handleToggleFavorite = async () => {
    if (!user) return;
    
    setFavoriteLoading(true);
    const { error } = await toggleFavorite(id);
    if (!error) {
      setIsFavorited(!isFavorited);
    }
    setFavoriteLoading(false);
  };

  if (!eventData) return <div>Event not found.</div>;

  const handleAddToCart = () => {
    const price = typeof eventData.price === 'number' ? eventData.price : 49.0;
    add({ id: Number(eventData.id), title: eventData.title, price });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-3xl font-bold">{eventData.title}</h2>
        {user && (
          <button
            onClick={handleToggleFavorite}
            disabled={favoriteLoading}
            className={`p-2 rounded-full transition-colors ${
              isFavorited 
                ? 'text-red-500 hover:text-red-600 bg-red-50' 
                : 'text-gray-400 hover:text-red-500 bg-gray-50'
            } ${favoriteLoading ? 'opacity-50' : ''}`}
            title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            ♥
          </button>
        )}
      </div>
      <img src={eventData.image} alt={eventData.title} className="w-64 h-64 object-cover rounded mb-4" />
      <div className="space-y-1 text-gray-700 mb-4">
        <p><span className="font-semibold">Type:</span> {eventData.eventType}</p>
        <p><span className="font-semibold">Date:</span> {eventData.date}</p>
        {eventData.location && <p><span className="font-semibold">Location:</span> {eventData.location}</p>}
        <p className="text-gray-800">{eventData.description}</p>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={handleAddToCart} className="px-4 py-2 bg-blue-600 text-white rounded">Add to Cart</button>
        <button onClick={handleBuyNow} className="px-4 py-2 bg-green-600 text-white rounded">Buy Now</button>
      </div>
    </div>
  );
}

export default EventDetails;
