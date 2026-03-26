import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand & About */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="bg-orange-500 text-white px-2 py-1 rounded font-bold">AK</div>
              <span className="text-xl font-black text-white tracking-tighter uppercase">
                Electro<span className="text-orange-500">Hub</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Empowering your home with premium electrical solutions. From energy-efficient 
              Sufi Fans to smart lighting, AK ElectroHub is your trusted partner for quality and reliability.
            </p>
            <div className="flex space-x-4">
              <Facebook size={20} className="hover:text-orange-500 cursor-pointer transition" />
              <Instagram size={20} className="hover:text-orange-500 cursor-pointer transition" />
              <Twitter size={20} className="hover:text-orange-500 cursor-pointer transition" />
            </div>
          </div>

          {/* Column 2: Company Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-orange-500 transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-orange-500 transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-orange-500 transition">Contact Us</Link></li>
              <li><Link to="/dashboard" className="hover:text-orange-500 transition">My Account</Link></li>
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">E-Commerce</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/dashboard" className="hover:text-orange-500 transition">Addresses</Link></li>
              <li><Link to="/payment-methods" className="hover:text-orange-500 transition">Payment Methods</Link></li>
              <li><Link to="/dashboard" className="hover:text-orange-500 transition">Account Details</Link></li>
              <li><Link to="/forgot-password" className="hover:text-orange-500 transition">Lost Password</Link></li>
            </ul>
          </div>

          {/* Column 4: Shop Categories */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Shop</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/category/fans" className="hover:text-orange-500 transition">Ceiling Fans</Link></li>
              <li><Link to="/category/ac-dc-fans" className="hover:text-orange-500 transition">AC/DC Remote Fans</Link></li>
              <li><Link to="/category/lighting" className="hover:text-orange-500 transition">LED Lighting</Link></li>
              <li><Link to="/category/breakers" className="hover:text-orange-500 transition">Circuit Breakers</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>Copyright © {new Date().getFullYear()} [ak_powerhub] | All Rights Reserved</p>
          <div className="flex space-x-6 mt-4 md:mt-0 italic">
            <span>Powering Your World with Quality & Trust</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;