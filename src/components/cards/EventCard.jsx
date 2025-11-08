import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendar, FaClock, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';
import Button from '../common/Button';

/**
 * Event Card Component
 * Displays event information in a card format
 */
const EventCard = ({ event, isPast = false }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="card-base overflow-hidden group"
    >
      {/* Event Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {!isPast && event.registrationOpen && (
          <div className="absolute top-4 right-4 bg-secondary text-white px-3 py-1 rounded-full text-xs font-semibold">
            Open for Registration
          </div>
        )}
        {isPast && (
          <div className="absolute top-4 right-4 bg-gray-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Completed
          </div>
        )}
      </div>

      {/* Event Content */}
      <div className="p-6 space-y-4">
        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {event.categories.map((category, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
            >
              {category}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="heading-sm text-text-primary group-hover:text-primary transition-colors">
          {event.title}
        </h3>

        {/* Description */}
        <p className="text-text-secondary text-sm line-clamp-2">
          {event.description}
        </p>

        {/* Event Details */}
        <div className="space-y-2 text-sm text-text-secondary">
          <div className="flex items-center space-x-2">
            <FaCalendar className="text-primary" />
            <span>{formatDate(event.date)}</span>
          </div>
          {event.time && (
            <div className="flex items-center space-x-2">
              <FaClock className="text-primary" />
              <span>{event.time}</span>
            </div>
          )}
          <div className="flex items-center space-x-2">
            <FaMapMarkerAlt className="text-primary" />
            <span>{event.location}</span>
          </div>
          {(event.capacity || event.attendees) && (
            <div className="flex items-center space-x-2">
              <FaUsers className="text-primary" />
              <span>
                {isPast
                  ? `${event.attendees} attendees`
                  : `Capacity: ${event.capacity}`}
              </span>
            </div>
          )}
        </div>

        {/* Action Button */}
        {!isPast && event.registrationOpen && (
          <Button variant="primary" size="sm" fullWidth>
            Register Now
          </Button>
        )}
      </div>
    </motion.article>
  );
};

export default EventCard;
