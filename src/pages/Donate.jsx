import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaUsers, FaGraduationCap, FaHandHoldingHeart,FaBookOpen, FaCopy, FaCheckCircle } from 'react-icons/fa';
import Button from '../components/common/Button';
import { BANK_DETAILS } from '../utils/constants';

/**
 * Donate Page Component
 * Information about donation options and impact
 */
const Donate = () => {
  const [copiedField, setCopiedField] = useState('');

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2000);
  };

  const donationImpact = [
    {
      icon: <FaGraduationCap />,
      amount: '',
      impact: 'Provides study materials for students',
    },
    {
      icon: <FaBookOpen />,
      amount: '',
      impact: 'Enables scholarship assistance for multiple students',
    },
    {
      icon: <FaHandHoldingHeart />,
      amount: '',
      impact: 'Supports a complete guidance program for students',
    },
    {
      icon: <FaHeart />,
      amount: '',
      impact: 'Enables financial assistance for multiple students',
    },
    
    
    

    
  ];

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
            <h1 className="heading-xl mb-6">Support Our Mission</h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Your generosity can transform a student's life. Every contribution, big or small,
              helps us provide quality education and guidance to deserving students.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Donation Impact */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="heading-lg text-center mb-12 text-text-primary"
          >
            Your Impact
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {donationImpact.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-accent-gray p-6 rounded-xl text-center hover:shadow-card transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary text-white rounded-full text-2xl mb-4">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-primary mb-3">{item.amount}</h3>
                <p className="text-text-secondary text-sm">{item.impact}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bank Details */}
      <section className="section-padding bg-accent-gray">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-lg text-center mb-8 text-text-primary"
            >
              Bank Transfer Details
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-xl shadow-card"
            >
              <div className="space-y-4">
                {/* Bank Name */}
                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <div>
                    <p className="text-sm text-text-secondary mb-1">Bank Name</p>
                    {/* <p className="text-lg font-semibold text-text-primary">{BANK_DETAILS.bankName}</p> */}
                  </div>
                </div>

                {/* Account Name */}
                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <div>
                    <p className="text-sm text-text-secondary mb-1">Account Name</p>
                    {/* <p className="text-lg font-semibold text-text-primary">{BANK_DETAILS.accountName}</p> */}
                  </div>
                </div>

                {/* Account Number */}
                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <div className="flex-1">
                    <p className="text-sm text-text-secondary mb-1">Account Number</p>
                    {/* <p className="text-lg font-semibold text-text-primary">{BANK_DETAILS.accountNumber}</p> */}
                  </div>
                  <button
                    onClick={() => copyToClipboard(BANK_DETAILS.accountNumber, 'account')}
                    className="ml-4 p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                    aria-label="Copy account number"
                  >
                    {copiedField === 'account' ? <FaCheckCircle /> : <FaCopy />}
                  </button>
                </div>

                {/* IFSC Code */}
                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <div className="flex-1">
                    <p className="text-sm text-text-secondary mb-1">IFSC Code</p>
                    {/* <p className="text-lg font-semibold text-text-primary">{BANK_DETAILS.ifscCode}</p> */}
                  </div>
                  <button
                    onClick={() => copyToClipboard(BANK_DETAILS.ifscCode, 'ifsc')}
                    className="ml-4 p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                    aria-label="Copy IFSC code"
                  >
                    {copiedField === 'ifsc' ? <FaCheckCircle /> : <FaCopy />}
                  </button>
                </div>

                {/* Branch */}
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-text-secondary mb-1">Branch</p>
                    {/* <p className="text-lg font-semibold text-text-primary">{BANK_DETAILS.branch}</p> */}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* QR Code Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-lg mb-6 text-text-primary"
            >
              Quick Donation via UPI
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-accent-gray p-8 rounded-xl inline-block"
            >
              <div className="w-64 h-64 bg-white rounded-lg flex items-center justify-center mb-4 mx-auto">
                <div className="text-center p-8">
                  <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-gray-400 text-sm">QR Code Placeholder</span>
                  </div>
                </div>
              </div>
              <p className="text-text-secondary text-sm">
                Scan this QR code with any UPI app to donate instantly
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Other Ways to Help */}
      <section className="section-padding bg-accent-gray">
        <div className="container-custom">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="heading-lg text-center mb-12 text-text-primary"
          >
            Other Ways to Contribute
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-card text-center"
            >
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                👨‍🏫
              </div>
              <h3 className="text-xl font-semibold mb-3 text-text-primary">Volunteer as Mentor</h3>
              <p className="text-text-secondary mb-4">
                Share your knowledge and experience with students who need guidance.
              </p>
              <Button variant="outline" size="sm">
                Apply to Volunteer
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-6 rounded-xl shadow-card text-center"
            >
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                📚
              </div>
              <h3 className="text-xl font-semibold mb-3 text-text-primary">Donate Books</h3>
              <p className="text-text-secondary mb-4">
                Contribute educational books and study materials for our library.
              </p>
              <Button variant="outline" size="sm">
                Learn More
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-6 rounded-xl shadow-card text-center"
            >
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🤝
              </div>
              <h3 className="text-xl font-semibold mb-3 text-text-primary">Corporate Partnership</h3>
              <p className="text-text-secondary mb-4">
                Partner with us through CSR initiatives and sponsorships.
              </p>
              <Button variant="outline" size="sm">
                Contact Us
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Transparency */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-lg mb-6 text-text-primary"
            >
              Our Commitment to Transparency
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-text-secondary mb-6"
            >
              We believe in complete transparency with our donors. Every rupee donated is accounted for
              and utilized directly for student welfare programs. Regular updates and financial reports
              are shared with all our contributors.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-accent-gray p-6 rounded-xl"
            >
              <p className="text-text-secondary">
                <strong className="text-text-primary">Tax Benefits:</strong> Donations to Sewa Warud Region
                are eligible for tax deductions under Section 80G of the Income Tax Act. Receipt will be
                provided for all donations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;
