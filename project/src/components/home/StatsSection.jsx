import React, { useEffect, useRef, useState } from 'react';
import { Users, Calendar, Building } from 'lucide-react';

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    {
      icon: Users,
      value: 500,
      label: 'Students Registered',
      suffix: '+'
    },
    {
      icon: Calendar,
      value: 50,
      label: 'Events Hosted',
      suffix: '+'
    },
    {
      icon: Building,
      value: 8,
      label: 'Departments',
      suffix: ''
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const AnimatedNumber = ({ value, isVisible, suffix = '' }) => {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
      if (isVisible) {
        let start = 0;
        const duration = 2000;
        const increment = value / (duration / 16);

        const timer = setInterval(() => {
          start += increment;
          if (start >= value) {
            setDisplayValue(value);
            clearInterval(timer);
          } else {
            setDisplayValue(Math.floor(start));
          }
        }, 16);

        return () => clearInterval(timer);
      }
    }, [isVisible, value]);

    return (
      <span className="text-4xl font-bold text-accent">
        {displayValue}{suffix}
      </span>
    );
  };

  return (
    <section ref={sectionRef} className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center p-6 rounded-xl bg-surface/30 backdrop-blur-sm"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/20 rounded-full mb-4">
                <stat.icon className="w-8 h-8 text-accent" />
              </div>
              <div className="mb-2">
                <AnimatedNumber 
                  value={stat.value} 
                  isVisible={isVisible} 
                  suffix={stat.suffix}
                />
              </div>
              <p className="text-text-secondary font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
