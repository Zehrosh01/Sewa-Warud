import React, { useState } from 'react';
import { motion } from 'framer-motion';
import EventCard from '../components/cards/EventCard';
import { events } from '../data/dummyData';

/**
 * Events Page Component
 * Displays upcoming and past events with filtering
 */
const Events = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="heading-xl mb-6">Events & Workshops</h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Join us for interactive sessions, workshops, and seminars designed to empower
              students and families with knowledge and guidance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="bg-white border-b border-gray-200 sticky top-16 md:top-20 z-40">
        <div className="container-custom">
          <div className="flex space-x-1 py-4">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'upcoming'
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:bg-gray-100'
              }`}
              aria-pressed={activeTab === 'upcoming'}
            >
              Upcoming Events ({events.upcoming.length})
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'past'
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:bg-gray-100'
              }`}
              aria-pressed={activeTab === 'past'}
            >
              Past Events ({events.past.length})
            </button>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="section-padding bg-accent-gray">
        <div className="container-custom">
          {activeTab === 'upcoming' && (
            <>
              {events.upcoming.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {events.upcoming.map((event) => (
                    <EventCard key={event.id} event={event} isPast={false} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-text-secondary text-lg">
                    No upcoming events scheduled at the moment. Check back soon!
                  </p>
                </div>
              )}
            </>
          )}

          {activeTab === 'past' && (
            <>
              {events.past.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {events.past.map((event) => (
                    <EventCard key={event.id} event={event} isPast={true} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-text-secondary text-lg">
                    No past events to display.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Event Guidelines */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-lg text-center mb-8 text-text-primary"
            >
              Event Participation Guidelines
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-accent-gray p-6 rounded-xl"
              >
                <h3 className="text-xl font-semibold mb-4 text-text-primary">
                  Registration Process
                </h3>
                <ul className="space-y-3 text-text-secondary">
                  <li className="flex items-start space-x-2">
                    <span className="text-primary font-bold">1.</span>
                    <span>Click on "Register Now" button on the event card</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-primary font-bold">2.</span>
                    <span>Fill out the registration form with accurate details</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-primary font-bold">3.</span>
                    <span>Receive confirmation email with event details</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-primary font-bold">4.</span>
                    <span>Attend the event with your confirmation ID</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-accent-gray p-6 rounded-xl"
              >
                <h3 className="text-xl font-semibold mb-4 text-text-primary">
                  Important Notes
                </h3>
                <ul className="space-y-3 text-text-secondary">
                  <li className="flex items-start space-x-2">
                    <span className="text-primary">•</span>
                    <span>Registration is mandatory for all events</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-primary">•</span>
                    <span>Limited seats available - register early</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-primary">•</span>
                    <span>Most events are free or have minimal fees</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-primary">•</span>
                    <span>Certificates provided for workshop completion</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="section-padding bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-lg mb-4"
            >
              Stay Updated
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg mb-8 text-white/90"
            >
              Subscribe to our newsletter to receive notifications about upcoming events,
              workshops, and program updates.
            </motion.p>
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for subscribing! Feature coming soon.');
              }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-3 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Email address"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </button>
            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
