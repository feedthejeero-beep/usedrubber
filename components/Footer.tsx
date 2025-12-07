import React from 'react';
import { Facebook, MapPin, Phone, MessageCircle } from 'lucide-react';
import { FACEBOOK_MARKETPLACE_URL } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-yellow flex items-center justify-center rounded-sm">
                <span className="text-black font-display font-bold text-xl leading-none">U</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tighter text-white">
                USED<span className="text-brand-yellow">RUBBER</span>
              </span>
            </div>
            <p className="text-gray-500">
              Your source for quality used tires. We keep you rolling for less.
              Serving the community with honest deals and reliable rubber.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-white uppercase text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Phone size={20} className="text-brand-yellow" />
                <a href="tel:4165006022" className="hover:text-brand-yellow transition-colors font-medium">416-500-6022</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <MessageCircle size={20} className="text-brand-yellow" />
                <span>Message us on Facebook</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <MapPin size={20} className="text-brand-yellow" />
                <span>Local Pickup Only</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-white uppercase text-lg mb-6">Connect</h4>
            <a 
              href={FACEBOOK_MARKETPLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1877F2] text-white px-6 py-3 rounded hover:bg-[#166fe5] transition-colors font-bold"
            >
              <Facebook size={20} />
              Follow on Marketplace
            </a>
          </div>

        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Used Rubber Company. All rights reserved.</p>
          <p className="mt-2 text-xs">This site is a showcase. All transactions occur via Facebook Marketplace.</p>
        </div>
      </div>
    </footer>
  );
};