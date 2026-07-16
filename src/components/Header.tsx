"use client";

import React, { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="font-bold text-2xl text-brand-dark">
              Malik <span className="text-brand-green">Kabadiwala</span>
            </a>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8">
            <a href="#" className="text-gray-700 hover:text-brand-green font-medium">Home</a>
            <a href="#about" className="text-gray-700 hover:text-brand-green font-medium flex flex-col items-center leading-tight"><span>About Us</span><span className="text-[10px] text-gray-500">(हमारा उद्देश्य)</span></a>
            <a href="#rates" className="text-gray-700 hover:text-brand-green font-medium">Scrap Rates</a>
            <a href="#services" className="text-gray-700 hover:text-brand-green font-medium">Services</a>
            <a href="#contact" className="text-gray-700 hover:text-brand-green font-medium">Contact Us</a>
          </nav>

          {/* Right Utilities (Desktop) */}
          <div className="hidden lg:flex items-center space-x-4">
            <form className="flex items-center border border-gray-300 rounded-full overflow-hidden focus-within:ring-2 focus-within:ring-brand-green focus-within:border-brand-green">
              <span className="pl-4 pr-2 text-gray-500 font-medium">+91</span>
              <input 
                type="tel" 
                placeholder="Mobile Number" 
                className="py-2 outline-none w-36 text-sm"
              />
              <button 
                type="submit" 
                className="bg-brand-green text-white px-4 py-2 font-medium hover:bg-green-700 transition flex flex-col items-center leading-tight"
              >
                <span>Get Callback</span>
                <span className="text-[10px] opacity-80">(कॉल बैक पाएं)</span>
              </button>
            </form>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-500 hover:text-gray-900 focus:outline-none p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-4 space-y-1 shadow-lg absolute w-full left-0">
          <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-green hover:bg-gray-50">Home</a>
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-green hover:bg-gray-50">About Us (हमारा उद्देश्य)</a>
          <a href="#rates" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-green hover:bg-gray-50">Scrap Rates</a>
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-green hover:bg-gray-50">Services</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-green hover:bg-gray-50">Contact Us</a>
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <form className="flex flex-col space-y-2">
              <div className="flex border border-gray-300 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-brand-green">
                <span className="px-3 py-2 bg-gray-50 border-r border-gray-300 text-gray-500 font-medium flex items-center">+91</span>
                <input 
                  type="tel" 
                  placeholder="Mobile Number" 
                  className="flex-1 py-2 px-3 outline-none w-full"
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-brand-green text-white px-4 py-3 rounded-md font-bold hover:bg-green-700 transition"
              >
                Get Callback (कॉल बैक पाएं)
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
