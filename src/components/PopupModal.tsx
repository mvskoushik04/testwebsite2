'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

interface PopupModalProps {
  imageSrc: string;
  altText?: string;
  delay?: number; // Delay in seconds before showing popup
  showOncePerSession?: boolean; // Only show once per browser session
  onClose?: () => void;
}

export default function PopupModal({ 
  imageSrc, 
  altText = "Popup Image", 
  delay = 2, 
  showOncePerSession = true,
  onClose 
}: PopupModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if popup should be shown based on session storage
    if (showOncePerSession) {
      const hasSeenPopup = sessionStorage.getItem('hasSeenPopup');
      if (hasSeenPopup) return;
    }

    // Show popup after delay
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [delay, showOncePerSession]);

  const handleClose = () => {
    setIsOpen(false);
    if (showOncePerSession) {
      sessionStorage.setItem('hasSeenPopup', 'true');
    }
    if (onClose) onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  // Handle escape key press
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm transition-all duration-300"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label="Popup modal"
    >
      <div className="relative mx-4 animate-in zoom-in-95 fade-in-0 duration-300">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute -right-3 -top-3 z-10 rounded-full bg-white p-2 shadow-lg transition-all hover:scale-110 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
          aria-label="Close popup"
        >
          <X className="h-5 w-5 text-gray-700" />
        </button>

        {/* Popup Image */}
        <div className="overflow-hidden rounded-2xl shadow-2xl">
          <Image
            src={imageSrc}
            alt={altText}
            width={600}
            height={400}
            className="h-auto w-full object-cover"
            priority
          />
        </div>

      </div>
    </div>
  );
}