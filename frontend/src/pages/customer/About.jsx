import React from "react";
import { Users, Award, Target, CheckCircle, Store } from "lucide-react";
// Assets import (Assuming they are in your assets folder)
import StoreStock from "/src/assets/images/shopstock.jpg";
import FounderImg from "/src/assets/images/aleem.jpg";
import CoFounderImg from "/src/assets/images/sami.jpg";

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="bg-slate-900 text-white py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
          About <span className="text-orange-500">Us</span>
        </h1>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto px-6 italic text-lg leading-relaxed">
          "Experience the cool breeze with less power" — AK ElectroHub is
          committed to quality and trust.
        </p>
      </div>

      {/* Story Section with Real Store Image */}
      <section className="py-20 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <Store className="text-orange-500" /> Our Physical Presence
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              AK ElectroHub stands for authenticity. Unlike generic online
              stores, we maintain a physical showroom with a vast inventory of
              premium brands like <strong>Sufi, Pak, and Royal Fans</strong>.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our store in Johar Town, Lahore, is a testament to our dedication
              to the electrical industry, offering everything from AC/DC
              inverter fans to smart lighting solutions.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-orange-500" size={20} />
                <span className="font-semibold text-slate-800">
                  Authentic Stock
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-orange-500" size={20} />
                <span className="font-semibold text-slate-800">
                  Direct Warranty
                </span>
              </div>
            </div>
          </div>

          {/* Image 7 (Stock Photo) Integration */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-orange-500/20 rounded-2xl blur-lg group-hover:bg-orange-500/30 transition duration-500"></div>
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={StoreStock}
                alt="AK ElectroHub Showroom Stock"
                className="w-full h-[400px] object-cover transform group-hover:scale-105 transition duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/80 to-transparent p-6">
                <p className="text-white text-sm font-bold italic">
                  Wide range of Sufi & Giga Fans available in-store.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Section with Founder Photo */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            Meet Our Leadership
          </h2>
          <div className="h-1 w-20 bg-orange-500 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Founder 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-slate-900 hover:-translate-y-2 transition-transform duration-300">
              {/* Circle Container */}
              <div className="w-32 h-32 rounded-full mx-auto mb-6 relative overflow-hidden border-4 border-orange-100 shadow-md">
                {/* Agar image load na ho toh icon niche nazar aayega background mein */}
                <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
                  <Users size={40} className="text-slate-400" />
                </div>

                {/* Main Circular Image */}
                <img
                  src={FounderImg}
                  alt="Muhammad Aleem Kasuri"
                  className="absolute inset-0 w-full h-full object-cover object-top z-10"
                />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Muhammad Aleem Kasuri
              </h3>
              <p className="text-orange-500 font-semibold mb-3 tracking-widest uppercase text-xs">
                Founder & CEO
              </p>
              <p className="text-gray-500 text-sm leading-relaxed">
                Driving the strategic vision of ElectroHub with years of
                expertise in the electrical distribution market.
              </p>
            </div>

            {/* Founder 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-orange-500 hover:-translate-y-2 transition-transform duration-300">
               <div className="w-32 h-32 rounded-full mx-auto mb-6 relative overflow-hidden border-4 border-orange-100 shadow-md">
                {/* Agar image load na ho toh icon niche nazar aayega background mein */}
                <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
                  <Users size={40} className="text-slate-400" />
                </div>

                {/* Main Circular Image */}
                <img
                  src={CoFounderImg}
                  alt="Muhammad Aleem Kasuri"
                  className="absolute inset-0 w-full h-full object-cover object-top z-10"
                />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Sami Ullah</h3>
              <p className="text-orange-500 font-semibold mb-3 tracking-widest uppercase text-xs">
                Co-Founder & Director
              </p>
              <p className="text-gray-500 text-sm leading-relaxed">
                Overseeing operations and ensuring that every product meets our
                high standards of quality and efficiency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="text-center p-6">
          <Target className="mx-auto text-orange-500 mb-4" size={48} />
          <h4 className="font-bold text-xl mb-2 text-slate-900">Our Mission</h4>
          <p className="text-gray-500 text-sm">
            To provide durable and affordable electrical solutions that enhance
            the lifestyle of our customers.
          </p>
        </div>
        <div className="text-center p-6">
          <Award className="mx-auto text-orange-500 mb-4" size={48} />
          <h4 className="font-bold text-xl mb-2 text-slate-900">Our Quality</h4>
          <p className="text-gray-500 text-sm">
            We only partner with top-tier brands like Sufi, Pak, and Royal Fans
            to ensure excellence.
          </p>
        </div>
        <div className="text-center p-6">
          <Users className="mx-auto text-orange-500 mb-4" size={48} />
          <h4 className="font-bold text-xl mb-2 text-slate-900">
            Customer First
          </h4>
          <p className="text-gray-500 text-sm">
            Your trust is our biggest asset. We provide 24/7 support for all
            technical queries.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
