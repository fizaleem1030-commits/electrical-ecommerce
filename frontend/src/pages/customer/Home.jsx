import React from 'react';
import { ShieldCheck, Truck, Headphones, Wallet } from 'lucide-react';
import ProductCard from '/src/components/products/ProductCard';

const Home = () => {
  // Sample data for demonstration - this will later come from your Django API
  const featuredProducts = [
    { id: 1, name: "Remote Fan AC/DC", price: 9500, discount_price: 8500, sale_percentage: 11, image: "https://via.placeholder.com/300" },
    { id: 2, name: "12W LED Bulb B22", price: 450, image: "https://via.placeholder.com/300" },
    { id: 3, name: "Circuit Breaker 32A", price: 1200, discount_price: 1000, sale_percentage: 17, image: "https://via.placeholder.com/300" },
    { id: 4, name: "Sufi Ceiling Fan 56", price: 8000, image: "https://via.placeholder.com/300" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative h-[500px] bg-slate-900 flex items-center overflow-hidden">
        {/* Background Overlay or Image could go here */}
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              AK Power<span className="text-orange-500">Hub</span>: Powering Your World
            </h1>
            <p className="mt-4 text-lg text-gray-300">
              Discover premium electrical solutions with quality and trust. From high-efficiency AC/DC fans to durable lighting.
            </p>
            <button className="mt-8 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-md transition duration-300 transform hover:scale-105">
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* 2. SERVICE HIGHLIGHTS */}
      <section className="py-12 bg-white shadow-sm">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <FeatureItem icon={<ShieldCheck size={40} className="text-orange-500"/>} title="1 Year Warranty" desc="On all major appliances" />
          <FeatureItem icon={<Truck size={40} className="text-orange-500"/>} title="Fast Delivery" desc="Quick shipping across Pakistan" />
          <FeatureItem icon={<Headphones size={40} className="text-orange-500"/>} title="24/7 Support" desc="Expert technical assistance" />
          <FeatureItem icon={<Wallet size={40} className="text-orange-500"/>} title="Budget Friendly" desc="Best prices in the market" />
        </div>
      </section>

      {/* 3. BEST SELLING PRODUCTS */}
      <section className="py-16 container mx-auto px-6">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Best Sellers</h2>
            <div className="h-1 w-20 bg-orange-500 mt-2"></div>
          </div>
          <button className="text-orange-600 font-semibold hover:underline">View All</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

// Sub-component for Service Highlights
const FeatureItem = ({ icon, title, desc }) => (
  <div className="flex flex-col items-center text-center p-4 hover:bg-gray-50 rounded-lg transition">
    <div className="mb-4">{icon}</div>
    <h3 className="font-bold text-slate-800 text-lg">{title}</h3>
    <p className="text-gray-500 text-sm">{desc}</p>
  </div>
);

export default Home;