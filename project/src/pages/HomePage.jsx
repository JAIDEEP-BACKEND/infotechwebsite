import React from 'react';
import HeroSection from '../components/home/HeroSection';
import EventsSection from '../components/events/EventsSection';
import AboutSection from '../components/home/AboutSection';
import StatsSection from '../components/home/StatsSection';
import ContactSection from '../components/home/ContactSection';

const HomePage = ({ events }) => {
  return (
    <div>
      <HeroSection />
      <EventsSection events={events} />
      <AboutSection />
      <StatsSection />
      <ContactSection />
    </div>
  );
};

export default HomePage;