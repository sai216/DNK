
import React from 'react';
import { SiteTheme } from '../types';

interface HeroProps {
  onStart: () => void;
  theme: SiteTheme;
}

const Hero: React.FC<HeroProps> = ({ onStart, theme }) => {
  return (
    <section className="relative min-h-[95vh] flex items-center overflow-hidden bg-white pt-16">
      {/* Dynamic background image based on theme (blossoming flowers) */}
      <div className="absolute inset-0 z-0">
        <img 
          src={theme.heroImage} 
          alt={theme.scriptText}
          className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
        />
        {/* Soft, ethereal gradient fade to white/light pink on the left for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 md:via-white/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-12 lg:px-24 w-full">
        <div className="max-w-3xl">
          <h2 className="text-stone-800 text-3xl md:text-4xl tracking-[0.2em] font-medium uppercase mb-4 animate-in fade-in slide-in-from-left-4 duration-700">
            {theme.greeting}
          </h2>
          <h1 className="script text-7xl md:text-[11rem] text-stone-900 leading-[0.85] mb-16 -ml-4 animate-in fade-in slide-in-from-left-6 duration-1000">
            {theme.scriptText}
          </h1>
          
          <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <button 
              onClick={onStart}
              style={{ backgroundColor: theme.primaryColor }}
              className="inline-block text-white px-12 py-5 text-sm font-bold tracking-[0.3em] uppercase shadow-2xl transition-all hover:brightness-105 hover:scale-[1.02] active:scale-95"
            >
              Shop All Flowers
            </button>
          </div>
        </div>
      </div>

      {/* Subtle bottom banner text for branding */}
      <div className="absolute bottom-10 left-0 right-0 z-10 text-center pointer-events-none">
        <p className="text-stone-600 text-[10px] md:text-sm tracking-[0.6em] uppercase font-bold opacity-50">
          Floral Elegance | A Premier Florist and Event Design House
        </p>
      </div>
    </section>
  );
};

export default Hero;
