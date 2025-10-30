import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { events } from '../assets/eventsData';
import EventCard from '../components/EventCard';
import EventCarousel from '../components/EventCarousel';
import CategoryCard from '../components/CategoryCard';
import ArtistCalendar from '../components/ArtistCalendar';
import { listEvents } from '../lib/eventsApi.js';

function Events() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const query = (params.get('q') || '').trim().toLowerCase();

  const [remoteEvents, setRemoteEvents] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    listEvents()
      .then(({ data, error }) => {
        if (!mounted) return;
        if (error || !Array.isArray(data)) {
          setError(error || 'failed_to_load');
          setRemoteEvents(null);
        } else {
          setRemoteEvents(data);
        }
      })
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  const eventsSource = Array.isArray(remoteEvents) && remoteEvents.length > 0 ? remoteEvents : events;

  // Consider anything not "Music" as Sports; then allow filtering by sport type
  const musicEvents = eventsSource.filter((e) => e.eventType?.toLowerCase() === 'music');
  const sportsEvents = eventsSource.filter((e) => e.eventType && e.eventType.toLowerCase() !== 'music');

  const sportOptions = ['All', 'Football', 'Basketball', 'Tennis', 'Cricket', 'Rugby'];
  const [selectedSport, setSelectedSport] = useState('All');

  // Sport category tiles rendered when a sport is selected instead of matches
  const sportCategories = {
    Football: [
      { title: 'Premier League', subtitle: 'England – Top 5 European leagues', emoji: '🏴' },
      { title: 'La Liga', subtitle: 'Spain – Top 5 European leagues', emoji: '🇪🇸' },
      { title: 'Bundesliga', subtitle: 'Germany – Top 5 European leagues', emoji: '🇩🇪' },
      { title: 'Serie A', subtitle: 'Italy – Top 5 European leagues', emoji: '🇮🇹' },
      { title: 'Ligue 1', subtitle: 'France – Top 5 European leagues', emoji: '🇫🇷' },
      { title: 'UEFA Champions League', subtitle: 'Europe – Elite competition', emoji: '⭐' },
      { title: 'Europa League', subtitle: 'UEFA Europa League', emoji: '🏆' },
      { title: 'Conference League', subtitle: 'UEFA Europa Conference League', emoji: '🏆' },
      { title: 'Hungarian League (NB I)', subtitle: 'Nemzeti Bajnokság I', emoji: '🇭🇺' },
      { title: 'MLS', subtitle: 'Major League Soccer', emoji: '🇺🇸' },
      { title: 'Saudi Pro League', subtitle: 'Top division in Saudi Arabia', emoji: '🇸🇦' },
      { title: 'International Tournaments', subtitle: 'Upcoming global competitions', emoji: '🌍' },
    ],
    Basketball: [
      { title: 'NBA', subtitle: 'National Basketball Association', emoji: '🏀' },
      { title: 'EuroLeague', subtitle: 'Top European club competition', emoji: '🇪🇺' },
      { title: 'FIBA Competitions', subtitle: 'World Cup & continental', emoji: '🌐' },
      { title: 'NCAA March Madness', subtitle: 'US College Championship', emoji: '🎓' },
      { title: 'International Competitions', subtitle: 'Global & continental tournaments', emoji: '🌍' },
    ],
    Tennis: [
      { title: 'Australian Open', subtitle: 'Grand Slam', emoji: '🇦🇺' },
      { title: 'French Open (Roland Garros)', subtitle: 'Grand Slam', emoji: '🇫🇷' },
      { title: 'Wimbledon', subtitle: 'Grand Slam', emoji: '🇬🇧' },
      { title: 'US Open', subtitle: 'Grand Slam', emoji: '🇺🇸' },
      { title: 'ATP Tour', subtitle: 'Association of Tennis Professionals', emoji: '🎾' },
      { title: 'WTA Tour', subtitle: 'Women’s Tennis Association', emoji: '🎾' },
    ],
    Cricket: [
      { title: 'ICC Cricket World Cup', subtitle: '50-over World Championship', emoji: '🏏' },
      { title: 'ICC T20 World Cup', subtitle: 'Twenty20 World Championship', emoji: '🔥' },
      { title: 'ICC Champions Trophy', subtitle: 'Elite international tournament', emoji: '🏆' },
      { title: 'Asia Cup', subtitle: 'Major continental tournament', emoji: '🌏' },
      { title: 'The Ashes', subtitle: 'England vs Australia Test series', emoji: '🧱' },
    ],
    Rugby: [
      { title: 'Rugby World Cup', subtitle: 'Global championship', emoji: '🏉' },
      { title: 'Six Nations', subtitle: 'Europe’s premier annual tournament', emoji: '🇪🇺' },
      { title: 'The Rugby Championship', subtitle: 'Southern Hemisphere tournament', emoji: '🌏' },
      { title: 'European Champions Cup', subtitle: 'Top European clubs', emoji: '🏆' },
    ],
  };

  // Filter sports events based on selected sport
  const matchesQuery = (e) => {
    if (!query) return true;
    return (
      e.title?.toLowerCase().includes(query) ||
      e.eventType?.toLowerCase().includes(query) ||
      e.location?.toLowerCase().includes(query)
    );
  };

  const filteredSportsEvents = (selectedSport === 'All' 
    ? sportsEvents 
    : sportsEvents.filter(event => event.eventType.toLowerCase() === selectedSport.toLowerCase())
  ).filter(matchesQuery);

  // Get mainstream events from all sports for carousel (top events from each sport)
  const mainstreamEvents = eventsSource.filter(event => 
    ['Football', 'Basketball', 'Tennis', 'Cricket', 'Rugby'].includes(event.eventType)
  ).filter(matchesQuery);

  // Music: genres and major festivals
  const musicOptions = ['All', 'Pop', 'Rock', 'EDM', 'Hip-Hop', 'Jazz', 'Classical', 'Country', 'Metal', 'Reggae'];
  const [selectedMusic, setSelectedMusic] = useState('All');

  const musicMajorEvents = [
    { id: 201, title: 'Coachella', date: '2025-04-12', location: 'Indio, USA', image: '/vite.svg', eventType: 'Music' },
    { id: 202, title: 'Glastonbury', date: '2025-06-27', location: 'Somerset, UK', image: '/vite.svg', eventType: 'Music' },
    { id: 203, title: 'Tomorrowland', date: '2025-07-18', location: 'Boom, Belgium', image: '/vite.svg', eventType: 'Music' },
    { id: 204, title: 'Sziget Festival', date: '2025-08-10', location: 'Budapest, Hungary', image: '/vite.svg', eventType: 'Music' },
    { id: 205, title: 'Lollapalooza', date: '2025-08-02', location: 'Chicago, USA', image: '/vite.svg', eventType: 'Music' },
  ];

  const musicGenreTiles = [
    { title: 'Pop', subtitle: 'Charts & tours', emoji: '🎤' },
    { title: 'Rock', subtitle: 'Bands & gigs', emoji: '🎸' },
    { title: 'EDM', subtitle: 'Festivals & DJs', emoji: '🎧' },
    { title: 'Hip-Hop', subtitle: 'Rap & RnB', emoji: '🎶' },
    { title: 'Jazz', subtitle: 'Live sessions', emoji: '🎷' },
    { title: 'Classical', subtitle: 'Orchestras & recitals', emoji: '🎼' },
    { title: 'Country', subtitle: 'Tours & fairs', emoji: '🤠' },
    { title: 'Metal', subtitle: 'Concerts & festivals', emoji: '🤘' },
    { title: 'Reggae', subtitle: 'Live shows', emoji: '🟩' },
  ];

  // Artists per genre with sample event calendars
  const genreArtists = {
    Pop: [
      { artist: { name: 'Taylor Swift', genre: 'Pop' }, events: [
        { id: 'ts-1', date: '2025-05-04', location: 'London, UK' },
        { id: 'ts-2', date: '2025-05-18', location: 'Paris, France' },
      ]},
      { artist: { name: 'Dua Lipa', genre: 'Pop' }, events: [
        { id: 'dl-1', date: '2025-06-10', location: 'Berlin, Germany' },
        { id: 'dl-2', date: '2025-06-25', location: 'Madrid, Spain' },
      ]},
    ],
    Rock: [
      { artist: { name: 'Coldplay', genre: 'Rock' }, events: [
        { id: 'cp-1', date: '2025-07-02', location: 'Rome, Italy' },
        { id: 'cp-2', date: '2025-07-15', location: 'Amsterdam, NL' },
      ]},
      { artist: { name: 'Foo Fighters', genre: 'Rock' }, events: [
        { id: 'ff-1', date: '2025-08-05', location: 'Chicago, USA' },
        { id: 'ff-2', date: '2025-08-20', location: 'Toronto, Canada' },
      ]},
    ],
    EDM: [
      { artist: { name: 'Martin Garrix', genre: 'EDM' }, events: [
        { id: 'mg-1', date: '2025-07-19', location: 'Boom, Belgium' },
        { id: 'mg-2', date: '2025-09-01', location: 'Ibiza, Spain' },
      ]},
      { artist: { name: 'Armin van Buuren', genre: 'EDM' }, events: [
        { id: 'avb-1', date: '2025-07-25', location: 'Amsterdam, NL' },
        { id: 'avb-2', date: '2025-09-10', location: 'Prague, Czechia' },
      ]},
    ],
    'Hip-Hop': [
      { artist: { name: 'Drake', genre: 'Hip-Hop' }, events: [
        { id: 'dr-1', date: '2025-06-12', location: 'Los Angeles, USA' },
        { id: 'dr-2', date: '2025-06-28', location: 'New York, USA' },
      ]},
      { artist: { name: 'Kendrick Lamar', genre: 'Hip-Hop' }, events: [
        { id: 'kl-1', date: '2025-07-09', location: 'Atlanta, USA' },
        { id: 'kl-2', date: '2025-07-22', location: 'Miami, USA' },
      ]},
    ],
    Jazz: [
      { artist: { name: 'Kamasi Washington', genre: 'Jazz' }, events: [
        { id: 'kw-1', date: '2025-06-03', location: 'Paris, France' },
        { id: 'kw-2', date: '2025-06-17', location: 'Barcelona, Spain' },
      ]},
      { artist: { name: 'Diana Krall', genre: 'Jazz' }, events: [
        { id: 'dk-1', date: '2025-07-05', location: 'Vienna, Austria' },
        { id: 'dk-2', date: '2025-07-19', location: 'Zurich, Switzerland' },
      ]},
    ],
    Classical: [
      { artist: { name: 'London Symphony Orchestra', genre: 'Classical' }, events: [
        { id: 'lso-1', date: '2025-05-30', location: 'London, UK' },
        { id: 'lso-2', date: '2025-06-14', location: 'Paris, France' },
      ]},
      { artist: { name: 'Vienna Philharmonic', genre: 'Classical' }, events: [
        { id: 'vp-1', date: '2025-06-08', location: 'Vienna, Austria' },
        { id: 'vp-2', date: '2025-06-22', location: 'Munich, Germany' },
      ]},
    ],
    Country: [
      { artist: { name: 'Luke Combs', genre: 'Country' }, events: [
        { id: 'lc-1', date: '2025-08-07', location: 'Nashville, USA' },
        { id: 'lc-2', date: '2025-08-21', location: 'Austin, USA' },
      ]},
      { artist: { name: 'Carrie Underwood', genre: 'Country' }, events: [
        { id: 'cu-1', date: '2025-09-02', location: 'Dallas, USA' },
        { id: 'cu-2', date: '2025-09-16', location: 'Denver, USA' },
      ]},
    ],
    Metal: [
      { artist: { name: 'Metallica', genre: 'Metal' }, events: [
        { id: 'mt-1', date: '2025-06-11', location: 'Lisbon, Portugal' },
        { id: 'mt-2', date: '2025-06-25', location: 'Madrid, Spain' },
      ]},
      { artist: { name: 'Iron Maiden', genre: 'Metal' }, events: [
        { id: 'im-1', date: '2025-07-13', location: 'London, UK' },
        { id: 'im-2', date: '2025-07-27', location: 'Dublin, Ireland' },
      ]},
    ],
    Reggae: [
      { artist: { name: 'Damian Marley', genre: 'Reggae' }, events: [
        { id: 'dm-1', date: '2025-06-20', location: 'Kingston, Jamaica' },
        { id: 'dm-2', date: '2025-07-04', location: 'Miami, USA' },
      ]},
      { artist: { name: 'Bob Marley Tribute', genre: 'Reggae' }, events: [
        { id: 'bmt-1', date: '2025-08-12', location: 'London, UK' },
        { id: 'bmt-2', date: '2025-08-26', location: 'Berlin, Germany' },
      ]},
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-900">
          welcome to evenTix
        </h1>

        {loading && (
          <div className="mb-8">
            <p className="text-center text-gray-600">Loading events...</p>
          </div>
        )}
        {error && (
          <div className="mb-8 p-3 rounded border bg-red-50 border-red-200 text-red-700">
            Failed to load remote events. Showing local data.
          </div>
        )}

        {/* (Removed) Standalone Upcoming Major Events section; moved under Sports > All */}

        {/* Sports Events Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-8 text-gray-800">Sports Events</h2>
          
          {/* Sport Filter Buttons */}
          <div className="flex flex-wrap gap-2 mb-6">
            {sportOptions.map((sport) => (
              <button
                key={sport}
                onClick={() => setSelectedSport(sport)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedSport === sport
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {sport}
              </button>
            ))}
          </div>

          {/* Show Upcoming Major Events carousel when All is selected */}
          {selectedSport === 'All' && (
            <div className="mb-10">
              <h3 className="text-2xl font-semibold mb-6 text-gray-800">Upcoming Major Events</h3>
              <EventCarousel events={mainstreamEvents} />
            </div>
          )}

          {selectedSport !== 'All' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sportCategories[selectedSport] ? (
                sportCategories[selectedSport].map((cat) => (
                  <CategoryCard
                    key={cat.title}
                    title={cat.title}
                    subtitle={cat.subtitle}
                    emoji={cat.emoji}
                  />
                ))
              ) : filteredSportsEvents.length > 0 ? (
                filteredSportsEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))
              ) : (
                <div className="col-span-full text-center py-8">
                  <p className="text-gray-500">No sports events available for {selectedSport}</p>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Music Events Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-8 text-gray-800">Music Events</h2>
          
          {/* Music Genre Filter Buttons */}
          <div className="flex flex-wrap gap-2 mb-6">
            {musicOptions.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedMusic(genre)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedMusic === genre
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>

          {/* Show Upcoming Major Events carousel when All is selected */}
          {selectedMusic === 'All' && (
            <div className="mb-10">
              <h3 className="text-2xl font-semibold mb-6 text-gray-800">Upcoming Major Events</h3>
              <EventCarousel events={musicMajorEvents} />
            </div>
          )}

          {/* Show artist calendars when a specific genre is selected */}
          {selectedMusic !== 'All' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(genreArtists[selectedMusic] || []).map(({ artist, events }) => (
                <ArtistCalendar key={artist.name} artist={artist} events={events} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Events;
