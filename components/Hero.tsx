import React from 'react';
import { ShoppingBag, BadgeCheck } from 'lucide-react';
import { Button } from './Button';
import { FACEBOOK_MARKETPLACE_URL } from '../constants';

export const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-brand-dark border-b border-white/10">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-gray/20 -skew-x-12 translate-x-20 z-0"></div>
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent z-10"></div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-32 md:pb-40">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-brand-yellow/10 border border-brand-yellow/20 px-3 py-1 rounded-full mb-6">
            <BadgeCheck size={16} className="text-brand-yellow" />
            <span className="text-brand-yellow text-sm font-bold uppercase tracking-wider">Trusted Local Seller</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-[0.9] mb-8">
            USED TIRES.<br />
            <span className="text-brand-yellow">FAIR PRICES.</span><br />
            READY TO ROLL.
          </h1>
          
          <p className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
            From Honda Civics to Ford F150s and Sprinter Vans. We stock high-quality used tires for every driver. Save money without compromising safety.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => window.open(FACEBOOK_MARKETPLACE_URL, '_blank')}>
              <ShoppingBag size={20} />
              Shop on Facebook
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};