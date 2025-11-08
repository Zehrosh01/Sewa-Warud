import React from 'react';

/**
 * Responsive Google Form Embed Component
 * Makes Google Forms fully responsive across all devices
 */
const GoogleFormEmbed = ({ formUrl, title = "Application Form" }) => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative w-full overflow-hidden rounded-xl shadow-card bg-white" 
           style={{ paddingTop: '120%' }}>
        <iframe
          src={formUrl}
          className="absolute top-0 left-0 w-full h-full border-0"
          title={title}
          loading="lazy"
        >
          Loading form...
        </iframe>
      </div>
    </div>
  );
};

export default GoogleFormEmbed;
