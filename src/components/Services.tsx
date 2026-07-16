import React from 'react';

export default function Services() {
  const services = [
    {
      title: "Ferrous & Non-Ferrous Metals (सभी प्रकार के धातु)",
      description: "Trusted Metal Scrap Buyers, Iron Scrap Buyers (लोहे के खरीदार), Copper Scrap Buyers, Brass Scrap Buyers, and Aluminium Scrap Buyers. We operate as premier Steel Scrap Dealers, ensuring top price for copper and aluminium cables via our specialist Wire Scrap Buyers service.",
      image: "/metal_scrap.png"
    },
    {
      title: "Industrial & Machinery (मशीनरी और इंडस्ट्रियल स्क्रैप)",
      description: "Heavy-duty Industrial Scrap Buyers specializing in commercial clearances across Okhla, Bawana, Faridabad, and Noida. Our expert Machinery Scrap Buyers and Motor Scrap Buyers assess assets on-site to offer highly lucrative bulk rates.",
      image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "E-Waste & Appliances (इलेक्ट्रॉनिक कचरा और उपकरण)",
      description: "Certified Electronic Scrap Buyers. For climate upgrades, rely on our AC Scrap Dealers and AC Scrap Buyers (पुराने एसी के खरीदार). We safely process hazardous materials as dedicated Inverter Scrap Buyers and Battery Scrap Buyers.",
      image: "/ewaste_scrap.png"
    }
  ];

  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Comprehensive Scrap Buying Services</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">We buy all types of scrap from residential, commercial, and industrial clients across Delhi NCR at the best mandi rates.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((svc, i) => (
            <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition">
              <div className="h-48 overflow-hidden">
                <img src={svc.image} alt={svc.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-brand-dark mb-3">{svc.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{svc.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
