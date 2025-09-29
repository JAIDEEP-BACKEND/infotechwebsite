import React from 'react';
import { Calendar } from 'lucide-react';

const Footer = () => {
  const quickLinks = ['Events', 'About', 'Contact', 'Help Center'];
  const departments = ['Computer Science', 'Electronics', 'Mechanical', 'Biotechnology'];

  return (
    <footer className="bg-background text-text-primary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Calendar className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold">CEC Events</span>
            </div>
            <p className="text-text-secondary">
              Connecting students with opportunities through engaging events and workshops.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Departments</h3>
            <ul className="space-y-2">
              {departments.map((dept) => (
                <li key={dept}>
                  <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                    {dept}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="text-text-secondary space-y-2">
              <p>events@cgc.edu.in</p>
              <p>+91 00000 00000</p>
              <p>Block3, CGC Landran</p>
              <p>Mon–Fri: 9:15 AM–4:30 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-text-secondary">
            © 2025 CGC Events. All rights reserved.
          </p>
          <a href="#" className="text-text-secondary hover:text-accent transition-colors mt-2 md:mt-0">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
