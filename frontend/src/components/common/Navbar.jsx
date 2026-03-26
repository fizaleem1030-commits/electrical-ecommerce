import React, { useState } from "react";
import { ShoppingCart, User, Search, Menu, ChevronDown } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
// 1. useCart ko import karein
import { useCart } from "/src/components/layout/CartContext"; 

const Navbar = () => {
  const [isShopOpen, setIsShopOpen] = useState(false);
  
  // 2. Context se cartItems aur setIsCartOpen nikaalein
  const { cartItems, setIsCartOpen } = useCart();

  // 3. Total items count calculate karein
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const categories = [
    {
      name: "Ceiling Fans",
      sub: ["Pak Fans", "Royal Fans", "Starco Fans", "Sufi Fans", "SK Fans"],
    },
    {
      name: "Electrical Essentials",
      sub: ["Distribution Boxes", "Circuit Breakers"],
    },
    {
      name: "Lighting",
      sub: ["LED Bulbs", "Panel Lights", "Flood Lights"],
    },
  ];

  const navLinkStyles = ({ isActive }) => 
    `transition-colors duration-200 py-2 ${isActive ? 'text-orange-500 font-bold border-b-2 border-orange-500' : 'hover:text-orange-500 text-slate-600'}`;

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 text-white px-2 py-1 rounded font-bold transition-colors group-hover:bg-orange-500">
              AK
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tighter uppercase whitespace-nowrap">
              Electro<span className="text-orange-500">Hub</span>
            </span>
          </div>
          <div className="hidden xl:flex items-center gap-3 border-l pl-3 border-gray-300">
            <span className="text-[10px] leading-tight font-semibold text-gray-500 uppercase tracking-widest">
              Aleem Kasuri <br /> Electro Hub
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex flex-1 justify-center space-x-6 xl:space-x-8 font-medium">
          <NavLink to="/" className={navLinkStyles}>Home</NavLink>

          <div
            className="relative"
            onMouseEnter={() => setIsShopOpen(true)}
            onMouseLeave={() => setIsShopOpen(false)}
          >
            <button className="flex items-center gap-1 text-slate-600 hover:text-orange-500 transition py-2 focus:outline-none h-full">
              Shop <ChevronDown size={14} className={`transition-transform duration-200 ${isShopOpen ? 'rotate-180' : ''}`} />
            </button>

            {isShopOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-[650px] bg-white border border-gray-100 shadow-2xl rounded-b-xl p-8 grid grid-cols-3 gap-10 animate-in fade-in slide-in-from-top-2 duration-200">
                {categories.map((cat, idx) => (
                  <div key={idx} className="space-y-4">
                    <h3 className="font-extrabold text-slate-900 text-[11px] uppercase tracking-widest border-b border-gray-100 pb-2">
                      {cat.name}
                    </h3>
                    <ul className="space-y-2.5">
                      {cat.sub.map((sub, sIdx) => (
                        <li key={sIdx}>
                          <Link
                            to={`/category/${sub.toLowerCase().replace(/ /g, "-")}`}
                            className="text-[13px] text-gray-500 hover:text-orange-600 hover:translate-x-1 transition-all inline-block"
                            onClick={() => setIsShopOpen(false)}
                          >
                            {sub}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/blog" className={navLinkStyles}>Blog</NavLink>
          <NavLink to="/about" className={navLinkStyles}>About Us</NavLink>
          <NavLink to="/contact" className={navLinkStyles}>Contact Us</NavLink>
        </div>

        {/* Action Icons */}
        <div className="flex-shrink-0 flex items-center space-x-5">
          <div className="hidden md:block">
            <Search className="text-slate-600 cursor-pointer hover:text-orange-500 transition" size={20} />
          </div>
          <User className="text-slate-600 cursor-pointer hover:text-orange-500 transition" size={20} />
          
          {/* 4. Cart Button updated to open drawer and show real count */}
          <button 
            onClick={() => setIsCartOpen(true)} 
            className="relative group p-1 focus:outline-none"
          >
           <ShoppingCart className="text-slate-600 group-hover:text-orange-500 transition" size={22} />
            
            {/* Hamesha 0 dikhane ke liye condition hata di gayi hai */}
            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center shadow-sm">
              {totalItems} {/* Agar cart khali hai toh yahan 0 show hoga */}
            </span>
          </button>
          
          <button className="lg:hidden p-1">
            <Menu className="text-slate-600" size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;