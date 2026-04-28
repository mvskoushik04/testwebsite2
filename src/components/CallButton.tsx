'use client';

import React from 'react';
import { Phone } from 'lucide-react';

const CallButton = () => {
  // Replace with your school's phone number (include country code)
  const phoneNumber = "+916305159213"; // Example: +91 9876543210 for India
  const callUrl = `tel:${phoneNumber}`;

  const handleClick = () => {
    window.location.href = callUrl;
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-24 right-6 z-50 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
      aria-label="Call School"
    >
      <Phone size={28} />
    </button>
  );
};

export default CallButton;