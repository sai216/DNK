
import React from 'react';

interface InquirySectionProps {
  serviceName: string;
}

const InquirySection: React.FC<InquirySectionProps> = ({ serviceName }) => {
  return (
    <section id="inquire" className="py-20 bg-stone-50 border-t border-stone-100">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white p-12 shadow-xl rounded-sm">
          <h2 className="serif text-4xl text-stone-900 text-center mb-4">Inquire About {serviceName}</h2>
          <p className="text-center text-stone-500 mb-12 uppercase tracking-widest text-[10px] font-bold">
            Let's make your vision a reality
          </p>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <input 
                type="text" 
                placeholder="Full Name" 
                className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#5b726c] transition-colors" 
              />
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#5b726c] transition-colors" 
              />
            </div>
            <input 
              type="text" 
              defaultValue={serviceName} 
              readOnly 
              className="w-full px-4 py-3 border border-stone-100 bg-stone-50 text-stone-500 cursor-not-allowed focus:outline-none" 
            />
            <textarea 
              placeholder="Tell us about your event details..." 
              rows={5} 
              className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#5b726c] transition-colors"
            ></textarea>
            <button className="w-full bg-[#5b726c] text-white py-5 font-bold tracking-[0.2em] uppercase hover:bg-[#4a5d58] transition-all shadow-lg active:scale-95">
              Submit Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default InquirySection;
