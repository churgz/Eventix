import React from "react";
import { useParams } from "react-router-dom";
import { events } from "../assets/eventsData";

function EventDetails() {
  const { id } = useParams();
  const event = events.find(e => e.id === parseInt(id));

  if (!event) return <div>Event not found.</div>;

  return (
    <div>
      <h2>{event.title}</h2>
      <img src={event.image} alt={event.title} style={{ width: "200px" }} />
      <p>Type: {event.eventType}</p>
      <p>Date: {event.date}</p>
      <p>{event.description}</p>
      {/* Add more info here as needed */}
    </div>
  );
}

export default EventDetails;
