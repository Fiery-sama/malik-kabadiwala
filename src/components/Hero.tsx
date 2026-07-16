import React from 'react';

export default function Hero() {
  return (
    <section className="relative bg-brand-dark text-white overflow-hidden">
      {/* Background Graphic/Video Placeholder */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
          Turn Your Waste into <span className="text-brand-green">Value</span>
        </h1>
        <p className="text-xl md:text-2xl font-medium text-gray-300 mb-2">
          Scrap बेचें, सबसे अच्छे दाम पाएं - Delhi NCR का भरोसेमंद कबाड़ी वाला
        </p>
        <p className="max-w-3xl mx-auto text-lg text-gray-400 mb-10">
          The most trusted, eco-friendly scrap dealership for industrial, commercial, and residential clients across Delhi, Noida, Gurgaon, and Faridabad.
        </p>

        {/* Frictionless Lead Capture UI */}
        <div className="max-w-xl mx-auto bg-white rounded-3xl sm:rounded-full p-2 flex shadow-xl mb-8 flex-col sm:flex-row">
          <div className="flex items-center flex-1">
            <div className="flex items-center pl-4">
              <span className="text-gray-500 font-bold text-lg">+91</span>
            </div>
            <input 
              type="tel" 
              placeholder="Enter your Mobile Number" 
              className="flex-1 py-3 px-4 outline-none text-gray-800 text-lg w-full bg-transparent"
            />
          </div>
          <button className="bg-brand-green text-white px-6 md:px-8 py-3 rounded-2xl sm:rounded-full font-bold text-lg hover:bg-green-600 transition shadow-md whitespace-nowrap mt-2 sm:mt-0 flex flex-col items-center leading-tight">
            <span>Get Instant Callback</span>
            <span className="text-xs md:text-sm font-normal">(तुरंत कॉल बैक पाएं)</span>
          </button>
        </div>

        {/* Secondary CTAs */}
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <a href="#rates" className="text-white border border-gray-500 hover:bg-gray-800 px-6 py-3 rounded-full font-medium transition">
            View Today's Rates
          </a>
          <a href="#contact" className="text-white border border-brand-green bg-brand-green/20 hover:bg-brand-green/40 px-6 py-3 rounded-full font-medium transition">
            Get Quote on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
