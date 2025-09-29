import React from 'react';
import EventCard from './EventCard';

const EventsSection = ({ events }) => {
  return (
    <section id="events" className="py-16 bg-[#0f2940]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Upcoming Events</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Join our exciting lineup of workshops, competitions, and festivals designed to enhance your skills and connect with peers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;