import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaYoutube } from 'react-icons/fa';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { CONTACT_INFO, SOCIAL_LINKS } from '../utils/constants';
import { FaExternalLinkAlt } from 'react-icons/fa';

/**
 * Contact Page Component
 * Contact form and information
 */
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      alert('Thank you for contacting us! We will get back to you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      setIsSubmitting(false);
    }, 1500);
  };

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
            <h1 className="heading-xl mb-6">Get in Touch</h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Have questions about our programs? Want to volunteer or donate? We'd love to hear from you.
              Reach out and let's make a difference together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="heading-md mb-6 text-text-primary">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <Input
                  label="Full Name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  error={errors.name}
                />

                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                  error={errors.email}
                />

                <Input
                  label="Phone Number"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 1234567890"
                  helperText="Optional - We'll call you back if needed"
                />

                <Input
                  label="Subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                />

                <Input
                  label="Message"
                  type="textarea"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  required
                  error={errors.message}
                  rows={6}
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="heading-md mb-6 text-text-primary">Contact Information</h2>
                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FaMapMarkerAlt className="text-primary text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary mb-1">Office Address</h3>
                      <p className="text-text-secondary">{CONTACT_INFO.address}</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FaPhone className="text-primary text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary mb-1">Phone Number</h3>
                      <a
                        href={`tel:${CONTACT_INFO.phone}`}
                        className="text-text-secondary hover:text-primary transition-colors"
                      >
                        {CONTACT_INFO.phone}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FaEnvelope className="text-primary text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary mb-1">Email Address</h3>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="text-text-secondary hover:text-primary transition-colors"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="font-semibold text-text-primary mb-4">Connect With Us</h3>
                <div className="flex space-x-4">
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300"
                    aria-label="Facebook"
                  >
                    <FaFacebook size={20} />
                  </a>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300"
                    aria-label="Instagram"
                  >
                    <FaInstagram size={20} />
                  </a>
                  <a
                    href={SOCIAL_LINKS.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300"
                    aria-label="Twitter"
                  >
                    <FaTwitter size={20} />
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin size={20} />
                  </a>
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300"
                    aria-label="Youtube"
                  >
                    <FaYoutube size={20} />
                  </a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div>
                <h3 className="font-semibold text-text-primary mb-4">Find Us</h3>
                <div className="w-full h-64 bg-gray-200 rounded-xl overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center text-text-secondary">
                    <div className="text-center">
                      <FaMapMarkerAlt className="text-4xl mb-2 mx-auto" />
                      <p>Map Integration Placeholder</p>
                      <p className="text-sm mt-2">
                        Integrate Google Maps or OpenStreetMap here
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="bg-accent-gray p-6 rounded-xl">
                <h3 className="font-semibold text-text-primary mb-4">Office Hours</h3>
                <div className="space-y-2 text-text-secondary">
                  <p><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM</p>
                  <p><strong>Saturday:</strong> 10:00 AM - 4:00 PM</p>
                  <p><strong>Sunday:</strong> Closed</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>



      {/* Student Application Section */}
<section className="section-padding bg-white">
  <div className="container-custom">
    <div className="max-w-4xl mx-auto text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="heading-lg mb-6 text-text-primary"
      >
        Student Application Form
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-lg text-text-secondary mb-8"
      >
        Fill out our application form
        and our team will get back to you within 48 hours.
      </motion.p>
      
      {/* Option A: Open in new tab */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      >
        <a 
          href="https://docs.google.com/forms/d/e/1FAIpQLSdElgEMVGjCYfn_IjUsq1Rf1sav0eYLh2iXRQjZfbPESkaZEQ/viewform?vc=0&c=0&w=1&flr=0&pli=1" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <Button variant="primary" size="lg">
            Fill Application Form
            <FaExternalLinkAlt className="ml-2" />
          </Button>
        </a>
      </motion.div>
      
      {/* Option B: Embed the form (see below) */}
    </div>
  </div>
</section>


      {/* FAQ Section */}
      <section className="section-padding bg-accent-gray">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-lg text-center mb-12 text-text-primary"
            >
              Frequently Asked Questions
            </motion.h2>
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl"
              >
                <h3 className="font-semibold text-text-primary mb-2">
                  Who can benefit from your programs?
                </h3>
                <p className="text-text-secondary">
                  Our programs are designed for students from 8th grade to undergraduate level
                  who demonstrate potential but lack financial resources or proper guidance.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white p-6 rounded-xl"
              >
                <h3 className="font-semibold text-text-primary mb-2">
                  Are your services free?
                </h3>
                <p className="text-text-secondary">
                  Most of our programs are completely free. Some specialized workshops may have
                  minimal fees to cover material costs, but we ensure affordability for all.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white p-6 rounded-xl"
              >
                <h3 className="font-semibold text-text-primary mb-2">
                  How can I volunteer with Sewa Warud Region?
                </h3>
                <p className="text-text-secondary">
                  Fill out the contact form above mentioning your interest in volunteering,
                  or call us directly. We welcome educators, professionals, and anyone passionate
                  about student welfare.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default Contact;
