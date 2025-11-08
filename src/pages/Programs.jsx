import React from 'react';
import { motion } from 'framer-motion';
import ProgramCard from '../components/cards/ProgramCard';
import { programs } from '../data/dummyData';
import Button from '../components/common/Button';
import { Link } from 'react-router-dom';

/**
 * Programs Page Component
 * Lists all available programs and services
 */
const Programs = () => {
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
            <h1 className="heading-xl mb-6">Our Programs</h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Comprehensive support programs designed to guide students toward academic excellence
              and career success, regardless of their financial background.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <ProgramCard key={program.id} program={program} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* How to Apply Section */}
      <section className="section-padding bg-accent-gray">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-lg text-center mb-12 text-text-primary"
            >
              How to Participate
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-3 text-text-primary">Get in Touch</h3>
                <p className="text-text-secondary">
                  Contact us through our website, phone, or visit our office to express your interest
                  in any of our programs.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-3 text-text-primary">Initial Assessment</h3>
                <p className="text-text-secondary">
                  Our team will conduct a brief assessment to understand your needs and recommend
                  the most suitable programs.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-3 text-text-primary">Start Your Journey</h3>
                <p className="text-text-secondary">
                  Once enrolled, you'll have access to all program resources, mentorship sessions,
                  and continuous support.
                </p>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Link to="/contact">
                <Button variant="primary" size="lg">
                  Apply Now
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Eligibility Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-lg text-center mb-8 text-text-primary"
            >
              Who Can Participate?
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-accent-gray p-8 rounded-xl"
            >
              <ul className="space-y-4 text-text-secondary">
                <li className="flex items-start space-x-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Students from 8th grade to undergraduate level</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Families seeking guidance for their children's education</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Students demonstrating academic potential and motivation</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Individuals facing financial or guidance-related barriers</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>Residents of Warud region and surrounding areas</span>
                </li>
              </ul>
              <p className="mt-6 text-center text-sm text-text-secondary italic">
                All our programs are offered free of cost or at minimal fees to ensure accessibility for everyone.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
