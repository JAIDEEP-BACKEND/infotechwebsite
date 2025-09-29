import React from 'react';
import MagneticButton from '../common/MagneticButton';

const HeroSection = () => {
  const scrollToEvents = () => {
    document.getElementById('events')?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-gray-900 to-background overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="floating-orb orb-3"></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 leading-tight">
          Discover Upcoming
          <span className="block text-accent glowing-text">Department Events</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-text-secondary mb-8 max-w-3xl mx-auto leading-relaxed">
          Stay updated with workshops, hackathons, and fests. Join your community and never miss an opportunity to learn and grow.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <MagneticButton
            onClick={scrollToEvents}
            className="bg-accent text-background px-8 py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-all duration-300 shadow-lg shadow-accent/20"
          >
            View Events
          </MagneticButton>
        </div>

        <div className="text-sm text-text-secondary animate-pulse">
          <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2 pulse-dot"></span>
          Live events updating
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
