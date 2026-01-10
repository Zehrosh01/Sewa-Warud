/**
 * Application-wide constants
 * Centralized configuration for easy maintenance
 */

export const CONTACT_INFO = {
  email: 'sewawarud@gmail.com',
  phone: '+91 80553 97482',
  address: 'Warud Region, Maharashtra, India',
  coordinates: {
    lat: 21.4719,
    lng: 78.9753,
  },
};

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/sewawarud',
  instagram: 'https://www.instagram.com/sewawarud?utm_source=qr&igsh=MXZib3R2cmhxZGo5NA==',
  twitter: 'https://twitter.com/sewawarud',
  linkedin: 'https://linkedin.com/company/sewawarud',
  youtube: 'https://youtube.com/@sewawarud',
};

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Programs', path: '/programs' },
  { name: 'Events', path: '/events' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Donate', path: '/donate' },
  { name: 'Contact', path: '/contact' },
];

export const BANK_DETAILS = {
  bankName: 'State Bank of India',
  accountName: 'Sewa Warud Region',
  accountNumber: '1234567890',
  ifscCode: 'SBIN0001234',
  branch: 'Warud Branch',
};
