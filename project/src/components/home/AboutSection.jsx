import React from 'react';
import { Target, Users, Award, Lightbulb } from 'lucide-react';

const AboutSection = () => {
  const pillars = [
    {
      icon: Target,
      title: 'Mission',
      description: 'Empowering students through innovative events and workshops that foster learning and growth.'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Building connections and collaboration among students across all departments.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Delivering high-quality events with industry experts and cutting-edge content.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Staying ahead with emerging technologies and modern learning methodologies.'
    }
  ];

  return (
    <section id="about" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text-primary mb-4">About Our Portal</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            CEC Department Events Portal is your gateway to academic excellence and professional development through carefully curated events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, index) => (
            <div 
              key={pillar.title}
              className="text-center p-6 rounded-xl bg-surface/50 backdrop-blur-sm hover:bg-surface/70 transition-all duration-300 transform hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/20 rounded-full mb-4">
                <pillar.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">{pillar.title}</h3>
              <p className="text-text-secondary">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
