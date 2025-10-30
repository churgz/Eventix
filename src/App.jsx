import React from 'react';
import EventDetails from './pages/EventDetails.jsx';
import { Routes, Route } from 'react-router-dom';
import Events from './pages/Events.jsx';
import Navbar from './components/Navbar.jsx';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Events />} />
        <Route path="/event/:id" element={<EventDetails />} />
        {/* Add other routes here */}
      </Routes>
    </>
  );
}

export default App;
