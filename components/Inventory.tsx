import React from 'react';
import { ExternalLink, Facebook, Clock, MessageCircle, Layers } from 'lucide-react';
import { FACEBOOK_MARKETPLACE_URL } from '../constants';

export const Inventory: React.FC = () => {
  return (
    <section id="inventory" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white uppercase mb-8">
            Live <span className="text-brand-yellow">Inventory</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
            Our stock rotates too fast to keep a static list. We post fresh tire sets, pairs, and singles daily on our Facebook Marketplace profile.
          </p>
        </div>

        {/* Main CTA Card */}
        <div className="bg-brand-gray border border-white/10 rounded-2xl p-8 md:p-12 text-center max-w-3xl mx-auto shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-brand-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white uppercase mb-8">
              Find Your Size & Price Now
            </h3>
            
            <button 
              onClick={() => window.open(FACEBOOK_MARKETPLACE_URL, '_blank')}
              className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-brand-yellow text-black border-2 border-brand-yellow font-display font-bold text-xl uppercase py-4 px-12 hover:bg-white hover:border-white transition-all duration-300 rounded-sm"
            >
              <Facebook size={24} />
              Browse Listings
              <ExternalLink size={20} className="opacity-50" />
            </button>
            
            <p className="mt-6 text-sm text-gray-500 font-medium uppercase tracking-wider">
              Updated Daily • Direct Messaging • Local Pickup
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-5xl mx-auto">
          <div className="bg-black/40 p-6 rounded-xl border border-white/5 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-brand-gray rounded-full flex items-center justify-center mb-4 text-brand-yellow">
              <Clock size={24} />
            </div>
            <h4 className="text-white font-bold text-lg mb-2 uppercase">Real-Time Updates</h4>
            <p className="text-gray-400 text-sm">See exactly what's in the shop right now. If it's listed, it's available.</p>
          </div>

          <div className="bg-black/40 p-6 rounded-xl border border-white/5 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-brand-gray rounded-full flex items-center justify-center mb-4 text-brand-yellow">
              <MessageCircle size={24} />
            </div>
            <h4 className="text-white font-bold text-lg mb-2 uppercase">Instant Quotes</h4>
            <p className="text-gray-400 text-sm">Message us directly on listing for condition details and fitment checks.</p>
          </div>

          <div className="bg-black/40 p-6 rounded-xl border border-white/5 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-brand-gray rounded-full flex items-center justify-center mb-4 text-brand-yellow">
              <Layers size={24} />
            </div>
            <h4 className="text-white font-bold text-lg mb-2 uppercase">All Categories</h4>
            <p className="text-gray-400 text-sm">Sedan, Truck, SUV, and Commercial Van tires organized by size.</p>
          </div>
        </div>

      </div>
    </section>
  );
};