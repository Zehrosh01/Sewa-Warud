import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaArrowLeft } from 'react-icons/fa';
import Button from '../components/common/Button';

/**
 * 404 Not Found Page Component
 * Friendly error page for invalid routes
 */
const NotFound = () => {
  return (
    <div className="pt-16 md:pt-20 min-h-screen flex items-center justify-center bg-accent-gray">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* 404 Illustration */}
          <div className="mb-8">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-9xl font-bold text-primary mb-4"
            >
              404
            </motion.div>
            <div className="text-6xl mb-6">🔍</div>
          </div>

          {/* Error Message */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="heading-lg mb-4 text-text-primary"
          >
            Page Not Found
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg text-text-secondary mb-8 leading-relaxed"
          >
            Oops! The page you're looking for seems to have wandered off. 
            Don't worry, even the best students get lost sometimes. 
            Let's get you back on track!
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/">
              <Button variant="primary" size="lg">
                <FaHome className="mr-2" />
                Go to Homepage
              </Button>
            </Link>
            <button onClick={() => window.history.back()}>
              <Button variant="outline" size="lg">
                <FaArrowLeft className="mr-2" />
                Go Back
              </Button>
            </button>
          </motion.div>

          {/* Helpful Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 pt-8 border-t border-gray-300"
          >
            <p className="text-text-secondary mb-4">Looking for something specific?</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Link to="/programs" className="text-primary hover:underline">
                Programs
              </Link>
              <Link to="/events" className="text-primary hover:underline">
                Events
              </Link>
              <Link to="/about" className="text-primary hover:underline">
                About Us
              </Link>
              <Link to="/contact" className="text-primary hover:underline">
                Contact
              </Link>
              <Link to="/donate" className="text-primary hover:underline">
                Donate
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
