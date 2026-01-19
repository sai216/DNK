import React, { useState } from 'react';
import { Page } from '../types';
import { NAV_ITEMS } from '../constants';

interface NavbarProps {
  onNavigate: (page: Page, sub?: string) => void;
  currentPage: Page;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#1f4f48] via-[#2a6a62] to-[#1f4f48] shadow-2xl">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Top Section with Logo */}
        <div className="flex justify-between items-center py-4">
          
          {/* Logo - Left */}
          <div className="cursor-pointer hover:opacity-80 transition-opacity" onClick={() => onNavigate(Page.HOME)}>
            <img src="./images/Logo.png" alt="DNK GlamEvents Logo" className="h-28 w-28 object-contain" />
          </div>

          {/* Desktop Navigation - Center */}
          <div className="hidden lg:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <div 
                key={item.label}
                className="relative group"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button 
                  onClick={() => onNavigate(item.id as Page)}
                  className={`text-white hover:text-yellow-300 text-xs font-light transition-colors flex items-center gap-2 uppercase tracking-widest py-2 ${currentPage === item.id ? 'text-yellow-300 font-semibold border-b-2 border-yellow-300' : ''}`}
                >
                  {item.label}
                  {item.children && (
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </button>

                {/* Dropdown Menu */}
                {item.children && openDropdown === item.label && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-56 bg-white border border-yellow-200 shadow-2xl py-3 animate-in fade-in slide-in-from-top-2 duration-200 rounded-lg">
                    {item.children.map((child) => (
                      <button
                        key={child.label}
                        onClick={() => {
                          onNavigate(Page.SERVICES, child.id);
                          setOpenDropdown(null);
                        }}
                        className="w-full text-left px-6 py-3 text-xs text-stone-700 hover:bg-yellow-50 hover:text-yellow-700 transition-colors uppercase tracking-widest font-medium border-b border-yellow-100 last:border-0"
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex justify-end">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="text-white p-2 hover:bg-white/10 rounded transition-colors"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#2d5047] border-t border-white/10 py-6 px-6 space-y-3 animate-in slide-in-from-top-2 duration-200">
          {NAV_ITEMS.map((item) => (
            <div key={item.label}>
              <button 
                onClick={() => { 
                  onNavigate(item.id as Page); 
                  setMobileMenuOpen(false); 
                }}
                className="block py-3 text-white font-semibold text-xs tracking-widest uppercase hover:text-yellow-300 transition-colors w-full text-left"
              >
                {item.label}
              </button>
              {item.children && (
                <div className="pl-4 space-y-2 mt-2 border-l-2 border-yellow-300">
                  {item.children.map(child => (
                    <button 
                      key={child.label} 
                      onClick={() => { 
                        onNavigate(Page.SERVICES, child.id); 
                        setMobileMenuOpen(false); 
                      }}
                      className="block text-yellow-200 text-xs font-semibold tracking-widest uppercase hover:text-yellow-300 transition-colors w-full text-left"
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;