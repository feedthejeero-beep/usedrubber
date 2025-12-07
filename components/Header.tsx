import React from 'react';
import { Facebook, Phone } from 'lucide-react';
import { Button } from './Button';
import { FACEBOOK_MARKETPLACE_URL } from '../constants';

export const Header: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-brand-dark/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-yellow flex items-center justify-center rounded-sm">
              <span className="text-black font-display font-bold text-2xl leading-none">U</span>
            </div>
            <span className="font-display font-bold text-2xl tracking-tighter text-white">
              USED<span className="text-brand-yellow">RUBBER</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <a href="tel:4165006022" className="flex items-center gap-2 text-gray-300 hover:text-brand-yellow font-display font-bold transition-colors">
              <Phone size={18} className="text-brand-yellow" />
              <span>416-500-6022</span>
            </a>

            <a href={FACEBOOK_MARKETPLACE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-brand-yellow font-bold hover:text-white transition-colors">
              <Facebook size={20} />
              <span>FB Profile</span>
            </a>
            <Button onClick={() => window.open(FACEBOOK_MARKETPLACE_URL, '_blank')}>
              View Listings
            </Button>
          </div>

          {/* Mobile Nav - Direct Phone Link instead of Menu */}
          <div className="md:hidden">
            <a href="tel:4165006022" className="flex items-center gap-2 text-brand-yellow font-display font-bold hover:text-white transition-colors">
              <Phone size={20} />
              <span>416-500-6022</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};