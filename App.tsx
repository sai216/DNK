import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import AISuggestion from './components/AISuggestion';
import InquirySection from './components/InquirySection';
import TestimonialCarousel from './components/TestimonialCarousel';
import { FLOWER_PRODUCTS, RENTAL_ITEMS, GALLERY_IMAGES, getCurrentTheme, GIFT_PRODUCTS, isValentinesDay } from './constants';
import { Page, ServiceType } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [activeService, setActiveService] = useState<ServiceType>('weddings');
  
  // Calculate current theme once per session/render
  const currentTheme = useMemo(() => getCurrentTheme(), []);

  const navigateTo = (page: Page, sub?: string) => {
    setCurrentPage(page);
    if (sub) setActiveService(sub as ServiceType);
    window.scrollTo(0, 0);
  };

  const renderServiceContent = (type: ServiceType) => {
    switch (type) {
      case 'weddings':
        return (
          <div className="space-y-20">
            <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
              <img src="https://images.unsplash.com/photo-1519225495810-758b63300051?auto=format&fit=crop&q=80&w=800" className="w-full shadow-2xl rounded-lg" alt="Wedding Design" />
              <div className="space-y-6">
                <h2 className="serif text-5xl text-stone-900">Let us make your wedding flawless!</h2>
                <p className="text-stone-600 leading-relaxed">
                  We start with one on one consultation, where we learn and get to know exactly what your dream wedding looks like. We make this process very exciting by partnering with you to understand and give us more details to be able to execute your vision on your special day. With selections of beautiful flowers our glam team customize, style and design uniquely for your special day.
                </p>
                <div className="pt-6 border-t border-stone-100">
                  <h4 className="font-bold text-[#d4a5a5] uppercase tracking-widest mb-4">FLORALS & DESIGN INCLUSIONS:</h4>
                  <ul className="grid grid-cols-1 gap-y-3 text-sm text-stone-600">
                    <li className="flex items-start gap-2"><span className="text-[#d4a5a5]">•</span> Full floral, decor, and design</li>
                    <li className="flex items-start gap-2"><span className="text-[#d4a5a5]">•</span> Personal flower Bouquets / Boutonnières</li>
                    <li className="flex items-start gap-2"><span className="text-[#d4a5a5]">•</span> Corsages</li>
                    <li className="flex items-start gap-2"><span className="text-[#d4a5a5]">•</span> Room Glam Decor</li>
                    <li className="flex items-start gap-2"><span className="text-[#d4a5a5]">•</span> Ceremony Decor and Design (Arches / Aisle)</li>
                    <li className="flex items-start gap-2"><span className="text-[#d4a5a5]">•</span> Reception Decor and Design (SweetHeart Area, Estate Tables, Cake Table, Guest Tables)</li>
                    <li className="flex items-start gap-2"><span className="text-[#d4a5a5]">•</span> Cocktail Area Decor and Design</li>
                    <li className="flex items-start gap-2"><span className="text-[#d4a5a5]">•</span> Cards Table Decor and Design</li>
                    <li className="flex items-start gap-2"><span className="text-[#d4a5a5]">•</span> Gift Table Decor and Design</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="max-w-6xl mx-auto px-6 space-y-12">
              <h3 className="text-4xl serif text-stone-900 text-center">Design Specialties</h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="group">
                  <div className="overflow-hidden rounded-lg mb-4 h-56 bg-stone-100">
                    <img src="https://images.unsplash.com/photo-1519167271692-a2e38a9b0a3f?auto=format&fit=crop&q=80&w=600&h=400" alt="Full Floral Design" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h4 className="text-stone-800 font-semibold text-center">Full Floral & Decor Design</h4>
                </div>
                <div className="group">
                  <div className="overflow-hidden rounded-lg mb-4 h-56 bg-stone-100">
                    <img src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&q=80&w=600&h=400" alt="Bouquets" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h4 className="text-stone-800 font-semibold text-center">Personal Bouquets & Boutonnières</h4>
                </div>
                <div className="group">
                  <div className="overflow-hidden rounded-lg mb-4 h-56 bg-stone-100">
                    <img src="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=600&h=400" alt="Ceremony Design" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h4 className="text-stone-800 font-semibold text-center">Ceremony Decor (Arches & Aisle)</h4>
                </div>
                <div className="group">
                  <div className="overflow-hidden rounded-lg mb-4 h-56 bg-stone-100">
                    <img src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=600&h=400" alt="Reception Design" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h4 className="text-stone-800 font-semibold text-center">Reception Design (Tables & Sweetheart Area)</h4>
                </div>
                <div className="group">
                  <div className="overflow-hidden rounded-lg mb-4 h-56 bg-stone-100">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=400" alt="Cocktail Area" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h4 className="text-stone-800 font-semibold text-center">Cocktail Area Decor</h4>
                </div>
                <div className="group">
                  <div className="overflow-hidden rounded-lg mb-4 h-56 bg-stone-100">
                    <img src="https://images.unsplash.com/photo-1543269865-cbdf26cecbb7?auto=format&fit=crop&q=80&w=600&h=400" alt="Gift Table" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <h4 className="text-stone-800 font-semibold text-center">Gift & Cards Table Design</h4>
                </div>
              </div>
            </section>

            <InquirySection serviceName="Weddings" />
          </div>
        );

      case 'events':
        return (
          <div className="space-y-20">
            <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="serif text-5xl text-stone-900">Let's Celebrate!</h2>
                <p className="text-stone-600 leading-relaxed">
                  We also provide services for all other celebrations. DNK GlamEvents is here to assist you on your upcoming event. We start on a one on one consultation, making this process very exciting to get more understanding and details of your upcoming event. This helps us to create and execute the vision for your event.
                </p>
                <div className="space-y-3 pt-6">
                  {['Proposals', 'Engagement', 'Bridal Showers', 'Post wedding Brunch', 'Birthday Parties', 'Baby Showers', 'Baby Christening', 'Holiday Parties', 'Valentine\'s Day Parties', 'And many many more!'].map(item => (
                    <div key={item} className="flex items-center gap-3 text-stone-600">
                      <span className="text-[#d4a5a5] text-lg">✦</span>
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800" className="w-full shadow-2xl rounded-lg" alt="Events" />
            </section>
            <InquirySection serviceName="Events" />
          </div>
        );

      case 'productions':
        return (
          <div className="space-y-20">
            <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
              <img src="https://images.unsplash.com/photo-1540575467063-178f50002c4b?auto=format&fit=crop&q=80&w=800" className="w-full shadow-2xl rounded-lg" alt="Production" />
              <div className="space-y-6">
                <h2 className="serif text-5xl text-stone-900">Event Production</h2>
                <p className="text-stone-600 leading-relaxed">
                  Services for all your event production needs. We carry beautiful and unique events inventory to help you create your fabulous events.
                </p>
                <div className="space-y-4 pt-6">
                   {['Up-Lighting', 'Dance floor Wrap', 'Event Stage Wrap', 'Pipe and Drape', 'Invitations, Menu and Place Cards, Programs', 'Table Linens, Overlays, Napkins, Chair covers and Rentals'].map(s => (
                     <div key={s} className="flex items-center gap-4 text-stone-600">
                        <div className="w-2 h-2 rounded-full bg-[#d4a5a5]" />
                        <span className="font-medium">{s}</span>
                     </div>
                   ))}
                </div>
              </div>
            </section>
            <InquirySection serviceName="Event Productions" />
          </div>
        );

      case 'rentals':
        return (
          <div className="space-y-20">
            <section className="max-w-[1400px] mx-auto px-6 space-y-12">
              <div className="text-center max-w-3xl mx-auto space-y-6">
                <h2 className="serif text-5xl text-stone-900">Rentals</h2>
                <p className="text-stone-600 leading-relaxed text-lg">
                  Explore our inventory of unique pieces to elevate your special day.
                </p>
                <p className="text-stone-600 leading-relaxed">
                  At DNK GlamEvents, we carry very beautiful and unique events inventory to help you create your fabulous events. We're here to serve you with all your event rentals to ensure your event goes as planned and be able to execute your design. Contact us now for your event rentals.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {RENTAL_ITEMS.map((item, idx) => (
                  <div key={idx} className="p-4 bg-white border border-stone-100 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow rounded">
                    <div className="w-2 h-2 rounded-full bg-[#d4a5a5] flex-shrink-0" />
                    <span className="text-sm text-stone-600 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </section>
            <InquirySection serviceName="Rentals" />
          </div>
        );

      case 'balloon':
        return (
          <div className="space-y-20">
            <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="serif text-5xl text-stone-900">Balloon Setup</h2>
                <p className="text-stone-600 leading-relaxed">
                  Create magical moments with our professional balloon setup services. From simple balloon garlands to elaborate balloon installations, we create stunning balloon designs for all occasions.
                </p>
                <div className="space-y-4 pt-6">
                   {['Balloon Garlands', 'Balloon Arches', 'Balloon Backdrops', 'Custom Balloon Installations', 'Helium Balloon Bouquets', 'Balloon Centerpieces'].map(s => (
                     <div key={s} className="flex items-center gap-4 text-stone-600">
                        <div className="w-2 h-2 rounded-full bg-[#d4a5a5]" />
                        <span className="font-medium">{s}</span>
                     </div>
                   ))}
                </div>
              </div>
              <img src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=800" className="w-full shadow-2xl rounded-lg" alt="Balloon Setup" />
            </section>
            <InquirySection serviceName="Balloon Setup" />
          </div>
        );

      case 'corporate':
        return (
          <div className="space-y-20">
            <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
              <img src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=800" className="w-full shadow-2xl rounded-lg" alt="Corporate" />
              <div className="space-y-6">
                <h2 className="serif text-5xl text-stone-900">Corporate Events</h2>
                <p className="text-stone-600 leading-relaxed">
                  Professional event planning and design for corporate functions, meetings, galas, and celebrations. We create memorable experiences that impress your clients and colleagues.
                </p>
                <div className="space-y-4 pt-6">
                   {['Corporate Galas', 'Conference Decor', 'Awards Ceremony Setup', 'Product Launch Events', 'Team Building Events', 'Holiday Corporate Parties'].map(s => (
                     <div key={s} className="flex items-center gap-4 text-stone-600">
                        <div className="w-2 h-2 rounded-full bg-[#d4a5a5]" />
                        <span className="font-medium">{s}</span>
                     </div>
                   ))}
                </div>
              </div>
            </section>
            <InquirySection serviceName="Corporate Events" />
          </div>
        );

      default:
        return null;
    }
  };

  const renderContent = () => {
    switch (currentPage) {
      case Page.HOME:
        return (
          <>
            {isValentinesDay() && (
              <div className="bg-gradient-to-r from-[#e11d48] to-[#fecdd3] py-8 px-6 text-center">
                <h2 className="text-white text-4xl font-bold mb-2">💝 Valentine's Day Specials 💝</h2>
                <p className="text-white text-lg">Romantic gifts and flowers for your special someone!</p>
              </div>
            )}
            <Hero theme={currentTheme} onStart={() => navigateTo(Page.SHOP)} />
            
            <section id="shop-preview" className="py-24 px-6 lg:px-12 max-w-[1400px] mx-auto">
              <div className="text-center mb-16">
                <h2 className="serif text-6xl text-stone-900 mb-4">Hand-Curated Arrangements</h2>
                <p className="text-stone-400 italic">Fresh, vibrant blooms delivered with same-day care</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
                {FLOWER_PRODUCTS.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <div className="mt-20 text-center">
                 <button 
                  onClick={() => navigateTo(Page.SHOP)} 
                  style={{ backgroundColor: currentTheme.primaryColor }}
                  className="text-white px-12 py-4 font-bold tracking-[0.3em] uppercase hover:brightness-110 transition-all rounded"
                >
                    View Full Collection
                 </button>
              </div>
            </section>

            {isValentinesDay() && (
              <section className="py-24 px-6 lg:px-12 max-w-[1400px] mx-auto bg-[#fecdd3]/20">
                <div className="text-center mb-16">
                  <h2 className="serif text-6xl text-[#e11d48] mb-4">Valentine's Day Gifts</h2>
                  <p className="text-stone-600 italic">Perfect presents to express your love</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
                  {GIFT_PRODUCTS.slice(0, 12).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                <div className="mt-20 text-center">
                   <button 
                    onClick={() => navigateTo(Page.SHOP)} 
                    className="bg-[#e11d48] text-white px-12 py-4 font-bold tracking-[0.3em] uppercase hover:brightness-110 transition-all rounded"
                  >
                      See All Valentine's Gifts
                   </button>
                </div>
              </section>
            )}

            <TestimonialCarousel />
          </>
        );

      case Page.ABOUT:
        return (
          <div className="pt-48 min-h-screen">
            <h1 className="text-center serif text-6xl text-[#5b726c] py-16">About Us</h1>
            <section className="bg-[#e8d3d3] py-24 px-6 lg:px-24">
              <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-0 border border-white shadow-2xl rounded-lg overflow-hidden">
                <div className="flex flex-col justify-center p-12 lg:p-20 text-center lg:text-left bg-white/40 backdrop-blur-md">
                  <h2 className="serif text-4xl text-stone-900 mb-2">All About</h2>
                  <h3 className="serif text-5xl text-stone-900 mb-8 font-bold">DNK GlamEvents</h3>
                  <p className="script text-3xl text-stone-800 mb-10 italic">"We create beautiful memories"</p>
                  <p className="text-stone-700 leading-relaxed text-lg mb-8 font-light">
                    Premier full service event planning and floral design in the Washington DC area.
                  </p>
                </div>
                <div className="relative aspect-square lg:aspect-auto">
                   <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800" alt="DNK GlamEvents" className="w-full h-full object-cover" />
                </div>
              </div>
            </section>
          </div>
        );

      case Page.SHOP:
        return (
          <div className="pt-48 min-h-screen px-6 py-16 bg-[#fdfcfb]">
            <h1 className="text-center serif text-7xl text-[#5b726c] mb-4 uppercase tracking-tight font-bold">Flowers and Gifts</h1>
            <p className="text-center text-stone-500 text-lg mb-16">Flowers, gifts, and beautiful home decor items</p>
            <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
              {FLOWER_PRODUCTS.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
              {GIFT_PRODUCTS.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        );

      case Page.SERVICES:
        return (
          <div className="pt-48 min-h-screen bg-white">
            <h1 className="text-center serif text-7xl text-[#5b726c] mb-20 capitalize">{activeService}</h1>
            {renderServiceContent(activeService)}
          </div>
        );

      case Page.GALLERY:
        return (
          <div className="pt-48 min-h-screen px-6 py-16">
            <h1 className="text-center serif text-7xl text-[#5b726c] mb-16 uppercase">Visual Storytelling</h1>
            <div className="max-w-[1400px] mx-auto columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {GALLERY_IMAGES.map((img, idx) => (
                <div key={idx} className="overflow-hidden bg-stone-50 border border-stone-100 shadow-sm rounded">
                  <img src={img} alt={`Gallery ${idx}`} className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-1000" />
                </div>
              ))}
            </div>
          </div>
        );

      case Page.CONTACT:
        return (
          <div className="pt-48 min-h-screen px-6 py-16 bg-white">
            <div className="max-w-2xl mx-auto">
              <h1 className="text-center serif text-6xl text-stone-900 mb-8">Get in Touch</h1>
              <div className="bg-[#e8d3d3]/20 p-12 rounded-lg space-y-8">
                <div className="text-center">
                  <h2 className="text-2xl font-semibold text-stone-800 mb-4">Contact Information</h2>
                  <div className="space-y-4 text-stone-600">
                    <p><span className="font-semibold">Service Area:</span> DC | MD | VA</p>
                    <p><span className="font-semibold">Email:</span> <a href="mailto:info@dnkglamevents.com" className="text-[#d4a5a5] hover:underline">info@dnkglamevents.com</a></p>
                    <p><span className="font-semibold">WhatsApp:</span> <a href="https://wa.me/17037795550" className="text-[#25D366] hover:underline">+1 (703) 779-5550</a></p>
                  </div>
                </div>
                <div className="border-t border-stone-200 pt-8">
                  <h3 className="text-xl font-semibold text-stone-800 mb-4">Ready to Plan?</h3>
                  <p className="text-stone-600 text-center">Reach out to us today for a personalized consultation. We'd love to help make your event unforgettable!</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar onNavigate={navigateTo} currentPage={currentPage} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      
      {/* Floating Elements */}
      <AISuggestion />

      <footer className="bg-stone-900 text-white py-24 px-6">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-20">
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center serif text-xl italic">D</div>
              <span className="text-2xl font-bold uppercase tracking-[0.3em] serif">DNK GlamEvents</span>
            </div>
            <p className="text-stone-400 text-lg leading-relaxed max-w-md font-light">
              Crafting elegant botanical stories in the DMV area since 2002.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.4em] mb-10">Navigate</h4>
            <ul className="space-y-6">
              {['Home', 'About Us', 'Shop', 'Gallery'].map(link => (
                <li key={link}><button onClick={() => navigateTo(link.toLowerCase().replace(' ', '') as Page)} className="text-stone-400 hover:text-white text-sm transition-colors font-light uppercase tracking-widest">{link}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.4em] mb-10">Contact</h4>
            <div className="space-y-4 text-stone-400 text-sm font-light">
              <p>DC | MD | VA Area</p>
              <p className="text-white font-bold tracking-widest">info@dnkglamevents.com</p>
              <p className="text-[#25D366] font-bold">WhatsApp: +1 (703) 779-5550</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;