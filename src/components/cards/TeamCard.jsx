import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';

/**
 * Team Card Component
 * Displays team member information
 */
const TeamCard = ({ member, index }) => {
  const socialIcons = {
    linkedin: FaLinkedin,
    twitter: FaTwitter,
    facebook: FaFacebook,
    instagram: FaInstagram,
  };

  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-base overflow-hidden group"
    >
      {/* Member Image */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-primary to-secondary">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Member Info */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-1">
          {member.name}
        </h3>
        <p className="text-primary font-medium mb-3 text-sm">
          {member.role}
        </p>
        <p className="text-text-secondary text-sm mb-4 line-clamp-3">
          {member.bio}
        </p>

        {/* Social Links */}
        {member.social && (
          <div className="flex space-x-3 pt-3 border-t border-gray-200">
            {Object.entries(member.social).map(([platform, url]) => {
              const Icon = socialIcons[platform];
              return Icon ? (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-primary transition-colors"
                  aria-label={`${member.name}'s ${platform} profile`}
                >
                  <Icon size={18} />
                </a>
              ) : null;
            })}
          </div>
        )}
      </div>
    </motion.article>
  );
};

export default TeamCard;
