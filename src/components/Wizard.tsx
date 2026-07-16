"use client";

import React, { useState } from 'react';

const CATEGORIES = [
  { id: 'metals', label: 'Metals' },
  { id: 'ewaste', label: 'E-Waste' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'paper', label: 'Paper' }
];

const ITEMS = {
  metals: [
    { id: 'copper', label: 'Copper (तांबा)', price: '₹550/Kg' },
    { id: 'brass', label: 'Brass (पीतल)', price: '₹350/Kg' },
    { id: 'steel', label: 'Steel/Iron (लोहा)', price: '₹27/Kg' },
    { id: 'aluminium', label: 'Aluminium (एल्युमीनियम)', price: '₹130/Kg' },
  ],
  ewaste: [
    { id: 'ac', label: 'AC Units (एसी)', price: '₹3500/Unit' },
    { id: 'battery', label: 'Batteries (बैटरी)', price: '₹80/Kg' },
    { id: 'pc', label: 'Computer', price: '₹600/Set' },
  ],
  industrial: [
    { id: 'motor', label: 'Electric Motors', price: '₹60/Kg' },
    { id: 'machinery', label: 'Heavy Machinery', price: 'Bulk Rate' },
  ],
  paper: [
    { id: 'cardboard', label: 'Cardboard (गत्ता)', price: '₹8/Kg' },
    { id: 'newspaper', label: 'Newspaper (रद्दी)', price: '₹13/Kg' },
  ]
};

export default function Wizard() {
  const [step, setStep] = useState(1);
  const [activeTab, setActiveTab] = useState('metals');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-20 bg-gray-50" id="wizard">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Book Your Free Pickup</h2>
          <p className="text-lg text-gray-600">Our 4-step process makes it incredibly easy to sell your scrap.</p>
        </div>

        {/* Stepper */}
        <div className="flex justify-between items-center mb-8 relative">
          <div className="absolute left-0 top-5 w-full h-1 bg-gray-200 -z-10"></div>
          {[
            { num: 1, label: 'Select Scrap' },
            { num: 2, label: 'Contact Info' },
            { num: 3, label: 'Location' },
            { num: 4, label: 'Schedule' }
          ].map((s) => (
            <div key={s.num} className="flex flex-col items-center bg-gray-50 px-2 sm:px-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mb-2 ${step >= s.num ? 'bg-brand-green text-white' : 'bg-gray-300 text-gray-600'}`}>
                {s.num < step ? '✓' : `0${s.num}`}
              </div>
              <span className={`text-xs sm:text-sm font-medium ${step >= s.num ? 'text-gray-900' : 'text-gray-500'}`}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Step 1: Select Scrap */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-10 border border-gray-100 min-h-[400px]">
          {step === 1 && (
            <div>
              <div className="flex overflow-x-auto space-x-4 mb-6 pb-2 border-b border-gray-200">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat.id} 
                    onClick={() => setActiveTab(cat.id)}
                    className={`px-4 sm:px-6 py-3 font-semibold whitespace-nowrap border-b-2 transition ${activeTab === cat.id ? 'border-brand-green text-brand-green' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {(ITEMS as any)[activeTab].map((item: any) => (
                  <div 
                    key={item.id} 
                    onClick={() => toggleItem(item.id)}
                    className={`cursor-pointer border rounded-lg p-4 flex items-center space-x-4 transition ${selectedItems.includes(item.id) ? 'border-brand-green bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <div className={`w-6 h-6 rounded flex items-center justify-center flex-shrink-0 ${selectedItems.includes(item.id) ? 'bg-brand-green' : 'border-2 border-gray-300'}`}>
                      {selectedItems.includes(item.id) && <span className="text-white text-xs">✓</span>}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{item.label}</h4>
                      <p className="text-brand-green font-medium text-sm">{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex justify-end">
                <button 
                  onClick={() => setStep(2)}
                  disabled={selectedItems.length === 0}
                  className="bg-brand-green text-white px-8 py-3 rounded font-bold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Continue to Contact Info
                </button>
              </div>
            </div>
          )}

          {/* Placeholder for Steps 2, 3, 4 */}
          {step > 1 && (
            <div className="flex flex-col items-center justify-center h-full py-20 text-center">
              <h3 className="text-2xl font-bold mb-4">You selected {selectedItems.length} items.</h3>
              <p className="text-gray-600 mb-8">This is a prototype. In the final version, this step will capture {step === 2 ? 'your name and phone' : step === 3 ? 'your precise location' : 'your preferred pickup date and time'}.</p>
              <div className="space-x-4">
                <button onClick={() => setStep(step - 1)} className="border border-gray-300 px-6 py-2 rounded text-gray-700 hover:bg-gray-50">Back</button>
                {step < 4 ? (
                  <button onClick={() => setStep(step + 1)} className="bg-brand-green text-white px-6 py-2 rounded font-bold hover:bg-green-700">Continue</button>
                ) : (
                  <button onClick={() => { alert('Pickup Scheduled successfully!'); setStep(1); setSelectedItems([]); }} className="bg-brand-dark text-white px-6 py-2 rounded font-bold hover:bg-black">Confirm Pickup</button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
