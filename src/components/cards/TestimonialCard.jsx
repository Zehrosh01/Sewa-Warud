import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

/**
 * Testimonial Card Component
 * Displays user testimonials
 */
const TestimonialCard = ({ testimonial, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-base p-6 h-full flex flex-col"
    >
      {/* Quote Icon */}
      <FaQuoteLeft className="text-primary text-3xl mb-4 opacity-50" />

      {/* Testimonial Content */}
      <p className="text-text-secondary mb-6 flex-grow italic">
        "{testimonial.content}"
      </p>

      {/* Rating */}
      <div className="flex mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <FaStar key={i} className="text-yellow-400" size={16} />
        ))}
      </div>

      {/* Author Info */}
      <div className="flex items-center space-x-3 border-t border-gray-200 pt-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full"
          loading="lazy"
        />
        <div>
          <h4 className="font-semibold text-text-primary text-sm">
            {testimonial.name}
          </h4>
          <p className="text-text-secondary text-xs">
            {testimonial.role}
          </p>
        </div>
      </div>
    </motion.article>
  );
};

export default TestimonialCard;
