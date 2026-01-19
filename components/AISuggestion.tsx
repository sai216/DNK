
import React, { useState } from 'react';
import { getFloralRecommendation } from '../services/geminiService';

const AISuggestion: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [occasion, setOccasion] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSuggest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!occasion) return;
    setLoading(true);
    const recommendation = await getFloralRecommendation(occasion, "someone special", "celebratory");
    setResult(recommendation);
    setLoading(false);
  };

  const whatsappNumber = "17037795550"; // Based on context provided previously

  return (
    <>
      {/* WhatsApp Button */}
      <a 
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
        title="WhatsApp Us"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.877 1.215 3.076.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* Floating AI Chat Icon */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[60] bg-stone-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center border-2 border-white"
        title="AI Floral Consultant"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        )}
      </button>

      {/* Chat Sidebar */}
      <div className={`fixed top-0 right-0 h-screen w-full sm:w-[400px] bg-white z-[55] shadow-2xl transform transition-transform duration-500 ease-in-out border-l border-stone-100 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="bg-[#e8d3d3] p-8">
            <h2 className="serif text-3xl text-stone-900 mb-2">Glam Assistant</h2>
            <p className="text-stone-600 text-xs font-bold uppercase tracking-widest">Powered by DNK AI</p>
          </div>

          <div className="flex-grow overflow-y-auto p-8 space-y-8">
            {!result ? (
              <div className="space-y-6">
                <div className="bg-stone-50 p-4 rounded-2xl rounded-tl-none border border-stone-100">
                  <p className="text-sm text-stone-600 italic">"Hi! I'm your virtual floral consultant. Tell me what's the occasion and I'll recommend the perfect arrangement for you."</p>
                </div>
                
                <form onSubmit={handleSuggest} className="space-y-4">
                  <input 
                    type="text"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    placeholder="E.g. Anniversary dinner..."
                    className="w-full px-4 py-3 border border-stone-200 focus:outline-none focus:border-[#5b726c] text-sm"
                  />
                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-stone-900 text-white py-4 font-bold tracking-widest uppercase text-xs hover:bg-[#5b726c] transition-colors disabled:opacity-50"
                  >
                    {loading ? 'ANALYZING...' : 'GET ADVICE'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <div className="bg-emerald-50 p-6 border border-emerald-100 rounded-2xl">
                  <h3 className="text-xl serif text-emerald-800 mb-3 italic">"{result.bouquetName}"</h3>
                  <p className="text-stone-600 text-sm leading-relaxed mb-6 font-light">{result.description}</p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-emerald-800/60 mb-2">Blooms to Include</h4>
                      <div className="flex flex-wrap gap-2">
                        {result.flowersIncluded.map((f: string) => (
                          <span key={f} className="bg-white px-2 py-1 text-[10px] text-emerald-700 border border-emerald-100 rounded">{f}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setResult(null)}
                  className="w-full text-xs font-bold uppercase tracking-widest text-stone-400 hover:text-stone-900 transition-colors"
                >
                  Start Over
                </button>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-stone-100 bg-stone-50">
            <p className="text-[10px] text-stone-400 text-center uppercase tracking-widest mb-4">Need immediate help?</p>
            <a 
              href={`https://wa.me/${whatsappNumber}`}
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 font-bold text-xs uppercase tracking-widest rounded shadow-sm hover:scale-[1.02] transition-transform"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default AISuggestion;
