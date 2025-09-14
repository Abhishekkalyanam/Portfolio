import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-emerald-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 text-emerald-200 mb-4">
            Built with <Heart className="text-red-400" size={16} fill="currentColor" /> by Abhishek Kalyanam
          </p>
          <p className="text-emerald-300 text-sm">
            Powered with React.js & Tailwind CSS | © 2024 All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;