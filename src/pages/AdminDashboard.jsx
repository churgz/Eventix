import React, { useState, useEffect } from 'react';
import { useAuth } from '../lib/AuthContext.jsx';
import { Link } from 'react-router-dom';
import { createEvent, listEvents, updateEvent, deleteEvent } from '../lib/eventsApi.js';

export default function AdminDashboard() {
  const { user, profile } = useAuth();
  const [form, setForm] = useState({
    title: '',
    eventType: '',
    date: '',
    location: '',
    price: '',
    image: '',
    description: '',
  });
  const [status, setStatus] = useState(null);
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && profile?.is_admin) {
      loadEvents();
    }
  }, [user, profile]);

  const loadEvents = async () => {
    setLoading(true);
    const { data, error } = await listEvents();
    if (!error && data) {
      setEvents(data);
    }
    setLoading(false);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price) || null,
    };
    
    let result;
    if (editingEvent) {
      result = await updateEvent(editingEvent.id, payload);
    } else {
      result = await createEvent(payload);
    }
    
    const { data, error } = result;
    if (error) {
      setStatus({ type: 'error', message: String(error) });
    } else {
      setStatus({ 
        type: 'success', 
        message: editingEvent 
          ? `Event updated successfully` 
          : `Event created (id: ${data?.[0]?.id || 'new'})` 
      });
      setForm({
        title: '',
        eventType: '',
        date: '',
        location: '',
        price: '',
        image: '',
        description: '',
      });
      setEditingEvent(null);
      loadEvents();
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setForm({
      title: event.title || '',
      eventType: event.eventType || '',
      date: event.date || '',
      location: event.location || '',
      price: event.price ? String(event.price) : '',
      image: event.image || '',
      description: event.description || '',
    });
    setStatus(null);
  };

  const handleCancelEdit = () => {
    setEditingEvent(null);
    setForm({
      title: '',
      eventType: '',
      date: '',
      location: '',
      price: '',
      image: '',
      description: '',
    });
    setStatus(null);
  };

  const handleDelete = async (eventId) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    
    const { error } = await deleteEvent(eventId);
    if (error) {
      setStatus({ type: 'error', message: String(error) });
    } else {
      setStatus({ type: 'success', message: 'Event deleted successfully' });
      loadEvents();
    }
  };

  if (!user || !profile?.is_admin) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
        <div className="p-3 rounded border bg-yellow-50 border-yellow-200 text-yellow-800">
          You need to be an admin to access this page.
        </div>
        <div className="mt-4 flex gap-3">
          <Link to="/login" className="px-4 py-2 bg-gray-700 text-white rounded">Admin Login</Link>
          <Link to="/admin-signup" className="px-4 py-2 bg-blue-600 text-white rounded">Admin Sign Up</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
      
      {/* Event Form */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">
          {editingEvent ? 'Edit Event' : 'Add New Event'}
        </h2>
        {status && (
          <div className={`mb-4 p-3 rounded border ${status.type === 'success' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
            {status.message}
          </div>
        )}
        <form className="grid grid-cols-1 gap-3" onSubmit={handleSubmit}>
          <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="border rounded px-3 py-2" required />
          <input name="eventType" value={form.eventType} onChange={handleChange} placeholder="Event Type (e.g., Football, Music)" className="border rounded px-3 py-2" required />
          <input name="date" value={form.date} onChange={handleChange} placeholder="Date (YYYY-MM-DD)" className="border rounded px-3 py-2" required />
          <input name="location" value={form.location} onChange={handleChange} placeholder="Location" className="border rounded px-3 py-2" />
          <input name="price" value={form.price} onChange={handleChange} placeholder="Price (e.g., 99.00)" className="border rounded px-3 py-2" />
          <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" className="border rounded px-3 py-2" />
          <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border rounded px-3 py-2" rows={4} />
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
              {editingEvent ? 'Update Event' : 'Create Event'}
            </button>
            {editingEvent && (
              <button type="button" onClick={handleCancelEdit} className="px-4 py-2 bg-gray-500 text-white rounded">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Events List */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Manage Events</h2>
        {loading ? (
          <p>Loading events...</p>
        ) : events.length === 0 ? (
          <p className="text-gray-600">No events found.</p>
        ) : (
          <div className="grid gap-4">
            {events.map((event) => (
              <div key={event.id} className="border rounded-lg p-4 flex items-start gap-4">
                <img 
                  src={event.image || '/placeholder-image.jpg'} 
                  alt={event.title} 
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{event.title}</h3>
                  <p className="text-sm text-gray-600">Type: {event.eventType}</p>
                  <p className="text-sm text-gray-600">Date: {event.date}</p>
                  <p className="text-sm text-gray-600">Location: {event.location || 'N/A'}</p>
                  <p className="text-sm text-gray-800">Price: ${event.price ? Number(event.price).toFixed(2) : 'Free'}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleEdit(event)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded text-sm hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(event.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}