import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, Tag, DollarSign, FileText, Link } from 'lucide-react';
import MagneticButton from '../common/MagneticButton';

const AddEventModal = ({ isOpen, onClose, onAddEvent }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    price: '',
    description: '',
    date: '',
    time: '',
    venue: '',
    registerLink: '#'
  });
  const [errors, setErrors] = useState({});

  const categories = ['Tech', 'Workshop', 'Competition', 'Festival', 'Seminar', 'Hackathon'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.price.trim()) newErrors.price = 'Price is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    if (!formData.venue.trim()) newErrors.venue = 'Venue is required';
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      const newEvent = {
        id: Date.now(),
        ...formData
      };
      onAddEvent(newEvent);
      setFormData({
        title: '',
        category: '',
        price: '',
        description: '',
        date: '',
        time: '',
        venue: '',
        registerLink: '#'
      });
      onClose();
    } else {
      setErrors(newErrors);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-surface rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text-primary">Add New Event</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                <FileText size={16} className="inline mr-1" />
                Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full px-3 py-2 bg-gray-700 border ${
                  errors.title ? 'border-red-500' : 'border-gray-600'
                } rounded-lg text-text-primary text-sm focus:outline-none focus:border-accent`}
                placeholder="Event title"
              />
              {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                <Tag size={16} className="inline mr-1" />
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-3 py-2 bg-gray-700 border ${
                  errors.category ? 'border-red-500' : 'border-gray-600'
                } rounded-lg text-text-primary text-sm focus:outline-none focus:border-accent`}
              >
                <option value="">Select category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <p className="mt-1 text-xs text-red-500">{errors.category}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                <DollarSign size={16} className="inline mr-1" />
                Price *
              </label>
              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className={`w-full px-3 py-2 bg-gray-700 border ${
                  errors.price ? 'border-red-500' : 'border-gray-600'
                } rounded-lg text-text-primary text-sm focus:outline-none focus:border-accent`}
                placeholder="e.g., ₹299 or Free"
              />
              {errors.price && <p className="mt-1 text-xs text-red-500">{errors.price}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                <MapPin size={16} className="inline mr-1" />
                Venue *
              </label>
              <input
                type="text"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                className={`w-full px-3 py-2 bg-gray-700 border ${
                  errors.venue ? 'border-red-500' : 'border-gray-600'
                } rounded-lg text-text-primary text-sm focus:outline-none focus:border-accent`}
                placeholder="Event venue"
              />
              {errors.venue && <p className="mt-1 text-xs text-red-500">{errors.venue}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                <Calendar size={16} className="inline mr-1" />
                Date *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={`w-full px-3 py-2 bg-gray-700 border ${
                  errors.date ? 'border-red-500' : 'border-gray-600'
                } rounded-lg text-text-primary text-sm focus:outline-none focus:border-accent`}
              />
              {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                <Clock size={16} className="inline mr-1" />
                Time *
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className={`w-full px-3 py-2 bg-gray-700 border ${
                  errors.time ? 'border-red-500' : 'border-gray-600'
                } rounded-lg text-text-primary text-sm focus:outline-none focus:border-accent`}
              />
              {errors.time && <p className="mt-1 text-xs text-red-500">{errors.time}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className={`w-full px-3 py-2 bg-gray-700 border ${
                errors.description ? 'border-red-500' : 'border-gray-600'
              } rounded-lg text-text-primary text-sm focus:outline-none focus:border-accent resize-none`}
              placeholder="Event description"
            />
            {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              <Link size={16} className="inline mr-1" />
              Registration Link
            </label>
            <input
              type="text"
              name="registerLink"
              value={formData.registerLink}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-text-primary text-sm focus:outline-none focus:border-accent"
              placeholder="Registration URL"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <MagneticButton
              type="submit"
              className="flex-1 bg-accent text-background px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors duration-300"
            >
              Add Event
            </MagneticButton>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-600 text-text-primary rounded-lg font-semibold hover:bg-gray-500 transition-colors duration-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEventModal;
