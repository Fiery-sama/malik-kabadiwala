import React from 'react';

export default function WhyChooseUs() {
  const features = [
    { title: "Best Market Rates", desc: "We guarantee the highest scrap prices in Delhi NCR." },
    { title: "Instant Payment", desc: "Get paid instantly via Cash, UPI, or Bank Transfer." },
    { title: "Digital Weighing Machine", desc: "100% accurate digital weighing for complete transparency." },
    { title: "Free Pickup", desc: "Zero transportation charges for scrap pickups." },
    { title: "Trusted by 5000+ Customers", desc: "A strong reputation across households and industries." },
    { title: "Same-Day Pickup", desc: "Schedule a pickup and we will arrive on the very same day." }
  ];

  return (
    <section className="py-20 bg-white" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-12 text-gray-900">Why Choose Malik Kabadiwala?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center bg-gray-50 rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-green/30 transition group">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-brand-green text-3xl font-bold mb-6 group-hover:scale-110 transition-transform">
                ✓
              </div>
              <h3 className="text-xl font-bold mb-3 text-brand-dark">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
