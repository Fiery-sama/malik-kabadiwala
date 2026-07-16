import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Left Side: Info & Map */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Contact Malik Kabadiwala <br/><span className="text-xl font-normal text-gray-300">(मुफ्त कोटेशन के लिए संपर्क करें)</span></h2>
            
            <div className="mb-8 space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-brand-green mt-1">📍</span>
                <div>
                  <p className="font-bold">Address:</p>
                  <p className="text-gray-300">123 Scrap Yard Road, Okhla Industrial Area, Phase 1, New Delhi, Delhi NCR 110020</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-brand-green mt-1">📞</span>
                <div>
                  <p className="font-bold">Phone (फोन):</p>
                  <p className="text-gray-300">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-brand-green mt-1">🕒</span>
                <div>
                  <p className="font-bold">Business Hours (खुलने का समय):</p>
                  <p className="text-gray-300">Mon - Sat: 8:00 AM - 7:00 PM <br/> Sunday: Open for Bulk Pickups</p>
                </div>
              </div>
            </div>

            {/* Placeholder Map */}
            <div className="w-full h-48 bg-gray-800 rounded-lg flex items-center justify-center border border-gray-700">
              <p className="text-gray-500">[ Google Maps Integration Placeholder ]</p>
            </div>
          </div>

          {/* Right Side: Bulk Form */}
          <div className="bg-white rounded-xl p-8 text-gray-900 shadow-xl">
            <h3 className="text-2xl font-bold mb-2">Request a Free Bulk Estimate</h3>
            <p className="text-gray-500 mb-6 text-sm">(मुफ्त अनुमान प्राप्त करें)</p>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name (नाम)</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-green focus:border-brand-green outline-none" placeholder="Your Full Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number (फोन नंबर)</label>
                <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-green focus:border-brand-green outline-none" placeholder="+91" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Material Type (स्क्रैप का प्रकार)</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-green focus:border-brand-green outline-none bg-white">
                  <option>Metals</option>
                  <option>Machinery</option>
                  <option>E-Waste</option>
                  <option>Paper/Cardboard</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Weight (अनुमानित वजन)</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-green focus:border-brand-green outline-none" placeholder="e.g. 500 Kg or 2 Tons" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Upload Photo (फोटो अपलोड करें)</label>
                <input type="file" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-brand-green file:text-white hover:file:bg-green-700 cursor-pointer" />
              </div>
              <button type="button" className="w-full bg-brand-dark text-white py-3 rounded-md font-bold hover:bg-black transition mt-4">
                Submit Request for Quote
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Malik Kabadiwala Delhi NCR. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
