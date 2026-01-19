
import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';

const TestimonialCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full overflow-hidden max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <span className="block text-[#7d9b76] font-bold tracking-[0.4em] uppercase text-[10px] mb-4">Kind Words</span>
        <h2 className="serif text-5xl text-stone-900">Our Glam Testimonials</h2>
      </div>
      
      <div 
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {TESTIMONIALS.map((t) => (
          <div key={t.id} className="w-full flex-shrink-0 px-4">
            <div className="bg-stone-50 p-12 border border-stone-100 shadow-sm text-center">
              <div className="text-[#d4a5a5] text-6xl serif mb-6">“</div>
              <p className="text-stone-600 mb-8 leading-relaxed font-light text-xl italic max-w-2xl mx-auto">
                {t.content}
              </p>
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-[#7d9b76] text-white rounded-full flex items-center justify-center font-bold text-xl mb-3">
                  {t.name[0]}
                </div>
                <p className="font-bold text-stone-900 text-sm tracking-widest uppercase">{t.name}</p>
                <p className="text-stone-400 text-[10px] uppercase tracking-widest">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {TESTIMONIALS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all ${currentIndex === idx ? 'bg-[#7d9b76] w-6' : 'bg-stone-300'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialCarousel;
