import React, { useState } from 'react';
import { Plus, Calendar, Users, BarChart3, LogOut } from 'lucide-react';
import { logout } from '../utils/auth';
import AddEventModal from '../components/admin/AddEventModal';
import MagneticButton from '../components/common/MagneticButton';

const AdminPage = ({ events, onAddEvent, onLogout }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogout = () => {
    logout();
    onLogout();
  };

  const stats = [
    {
      icon: Calendar,
      label: 'Total Events',
      value: events.length,
      color: 'text-accent'
    },
    {
      icon: Users,
      label: 'Registered Students',
      value: '500+',
      color: 'text-green-400'
    },
    {
      icon: BarChart3,
      label: 'This Month',
      value: events.filter(event => {
        const eventDate = new Date(event.date);
        const now = new Date();
        return eventDate.getMonth() === now.getMonth();
      }).length,
      color: 'text-yellow-400'
    }
  ];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Admin Dashboard</h1>
            <p className="text-text-secondary">Manage events and monitor activities</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={stat.label} className="bg-surface/50 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gray-700/50 rounded-lg">
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-text-secondary text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="mb-8">
          <MagneticButton
            onClick={() => setIsModalOpen(true)}
            className="bg-accent text-background px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors duration-300 flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Add New Event</span>
          </MagneticButton>
        </div>

        {/* Events List */}
        <div className="bg-surface/50 backdrop-blur-sm rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-700">
            <h2 className="text-xl font-semibold text-text-primary">All Events</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-700/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Event
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Venue
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {events.map((event) => (
                  <tr key={event.id} className="hover:bg-gray-700/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-text-primary">{event.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-accent/20 text-accent">
                        {event.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                      {new Date(event.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-primary">
                      {event.price}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                      {event.venue}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Event Modal */}
        <AddEventModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAddEvent={onAddEvent}
        />
      </div>
    </div>
  );
};

export default AdminPage;
