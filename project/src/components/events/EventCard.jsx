import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import MagneticButton from '../common/MagneticButton';

const EventCard = ({ event, index }) => {
  const cardRef = useRef(null);
  const titleRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [titleAnimated, setTitleAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible && !titleAnimated) {
      animateTitle();
      setTitleAnimated(true);
    }
  }, [isVisible, titleAnimated]);

  const animateTitle = () => {
    const title = titleRef.current;
    if (!title) return;

    const text = title.textContent;
    title.textContent = '';
    
    text.split('').forEach((char, i) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.opacity = '0';
      span.style.animation = `neonGlow 0.1s ease-in-out ${i * 0.05}s forwards`;
      title.appendChild(span);
    });
  };

  return (
    <div
      ref={cardRef}
      className={`relative bg-surface/50 backdrop-blur-sm rounded-xl p-6 transition-all duration-700 transform group ${
        isVisible ? 'liquid-reveal' : 'opacity-0'
      } hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-2`}
      style={{
        animationDelay: `${index * 0.2}s`
      }}
    >
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-sm rounded-full">
            {event.category}
          </span>
          <span className="text-2xl font-bold text-text-primary">{event.price}</span>
        </div>

        <h3 
          ref={titleRef}
          className="text-xl font-bold text-text-primary mb-3"
        >
          {event.title}
        </h3>

        <p className="text-text-secondary mb-4 line-clamp-3">
          {event.description}
        </p>

        <div className="space-y-2 mb-6 text-text-secondary">
          <div className="flex items-center">
            <Calendar size={16} className="mr-2" />
            <span>{new Date(event.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center">
            <Clock size={16} className="mr-2" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center">
            <MapPin size={16} className="mr-2" />
            <span>{event.venue}</span>
          </div>
        </div>

        <MagneticButton
          className="w-full bg-accent text-background px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300"
        >
          Register Now
        </MagneticButton>
      </div>
    </div>
  );
};

export default EventCard;
