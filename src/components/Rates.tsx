"use client";

import React, { useState } from 'react';

const ratesData = [
  { material: "Copper (तांबा)", desc: "Bare bright wire, heavy copper", price: "₹550" },
  { material: "Brass (पीतल)", desc: "Mixed brass, plumbing fittings", price: "₹350" },
  { material: "Aluminium (एल्युमीनियम)", desc: "Extrusions, cast aluminium", price: "₹130" },
  { material: "Steel / Iron (लोहा/स्टील)", desc: "Heavy melting steel, cast iron", price: "₹27" },
  { material: "Batteries (बैटरी)", desc: "Lead-acid car/inverter batteries", price: "₹80" },
  { material: "AC Units (एसी)", desc: "Window units, split systems", price: "₹3500", unit: "/Unit" },
  { material: "Motors (मोटर)", desc: "Industrial electric motors", price: "₹60" },
  { material: "Paper/Cardboard (रद्दी/गत्ता)", desc: "Baled cardboard, bulk office paper", price: "₹10" },
];

export default function Rates() {
  const [search, setSearch] = useState('');

  const filteredRates = ratesData.filter(r => 
    r.material.toLowerCase().includes(search.toLowerCase()) || 
    r.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="py-20 bg-gray-50" id="rates">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Today's Scrap Rate Chart (आज का स्क्रैप रेट)</h2>
          <p className="text-lg text-gray-600">Please note: Prices fluctuate based on local Delhi NCR mandi conditions. We guarantee the most competitive rates.</p>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <input 
              type="text" 
              placeholder="Search for a material (e.g., Brass)..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-green"
            />
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-dark text-white">
                  <th className="p-4 font-semibold">Material Type (सामग्री)</th>
                  <th className="p-4 font-semibold">Description (विवरण)</th>
                  <th className="p-4 font-semibold">Estimated Price</th>
                </tr>
              </thead>
              <tbody>
                {filteredRates.length > 0 ? (
                  filteredRates.map((r, i) => (
                    <tr key={i} className={`border-b border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="p-4 font-medium text-gray-900">{r.material}</td>
                      <td className="p-4 text-gray-600 text-sm">{r.desc}</td>
                      <td className="p-4 font-bold text-brand-green">{r.price}<span className="text-xs text-gray-500 font-normal">{r.unit || ' /Kg'}</span></td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="p-8 text-center text-gray-500">No materials found matching your search.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 bg-brand-green/10 border border-brand-green rounded-xl p-6 text-center">
          <p className="text-brand-dark font-medium mb-4">Do you have bulk industrial scrap or a large commercial clearance? You are eligible for special premium pricing! <br className="hidden md:block"/> <span className="text-sm">(अगर आपके पास ज्यादा मात्रा में स्क्रैप है, तो आपको बेहतर दाम मिलेंगे!)</span></p>
          <button className="bg-brand-dark text-white px-6 py-3 rounded-full font-bold hover:bg-black transition shadow-md">
            WhatsApp Us Photos for an Exact Quote
          </button>
        </div>
      </div>
    </section>
  );
}
