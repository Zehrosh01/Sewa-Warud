import React from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';
import Button from '../common/Button';

/**
 * Program Card Component
 * Displays program information in a card format
 */
const ProgramCard = ({ program, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-base p-6 h-full flex flex-col"
    >
      {/* Icon */}
      <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-3xl mb-4 transform hover:scale-110 transition-transform duration-300">
        {program.icon}
      </div>

      {/* Title */}
      <h3 className="heading-sm text-text-primary mb-3">
        {program.title}
      </h3>

      {/* Description */}
      <p className="text-text-secondary text-sm mb-4 flex-grow">
        {program.description}
      </p>

      {/* Program Details */}
      <div className="space-y-2 mb-4 text-sm">
        <div className="flex items-center space-x-2 text-text-secondary">
          <FaClock className="text-primary" />
          <span>Duration: {program.duration}</span>
        </div>
        <div className="flex items-center space-x-2 text-text-secondary">
          <FaCalendarAlt className="text-primary" />
          <span>Frequency: {program.frequency}</span>
        </div>
      </div>

      {/* Benefits */}
      <div className="border-t border-gray-200 pt-4 mb-4">
        <h4 className="font-semibold text-text-primary mb-3 text-sm">Key Benefits:</h4>
        <ul className="space-y-2">
          {program.benefits.map((benefit, idx) => (
            <li key={idx} className="flex items-start space-x-2 text-sm text-text-secondary">
              <FaCheckCircle className="text-secondary mt-0.5 flex-shrink-0" size={14} />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Button */}
      <Button variant="outline" size="sm" fullWidth>
        Learn More
      </Button>
    </motion.article>
  );
};

export default ProgramCard;
