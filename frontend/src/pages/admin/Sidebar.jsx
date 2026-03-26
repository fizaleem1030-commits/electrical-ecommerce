import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  ShoppingBag, 
  Users, 
  Settings, 
  LogOut,
  ExternalLink 
} from 'lucide-react';

const Sidebar = () => {
  const links = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Add Product', path: '/admin/add-product', icon: <PlusCircle size={20} /> },
    { name: 'Orders', path: '/admin/orders', icon: <ShoppingBag size={20} /> },
    { name: 'Customers', path: '/admin/customers', icon: <Users size={20} /> },
  ];

  return (
    <aside className="w-72 bg-slate-900 text-white min-h-screen sticky top-0 flex flex-col shadow-2xl">
      {/* Logo Section */}
      <div className="p-8 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center font-black text-xl">AK</div>
          <div>
            <h2 className="font-black text-lg leading-tight uppercase tracking-tighter">Admin <span className="text-orange-500">Panel</span></h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">ElectroHub v1.0</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-6 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end
            className={({ isActive }) => `
              flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all duration-300
              ${isActive 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20 translate-x-2' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
            `}
          >
            {link.icon}
            <span className="text-sm uppercase tracking-wider">{link.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="p-6 border-t border-slate-800 space-y-2">
        <NavLink to="/" className="flex items-center gap-4 px-4 py-4 text-slate-400 font-bold hover:text-orange-500 transition-colors">
          <ExternalLink size={20} />
          <span className="text-xs uppercase tracking-widest">View Website</span>
        </NavLink>
        
        <button className="w-full flex items-center gap-4 px-4 py-4 text-red-400 font-bold hover:bg-red-500/10 rounded-2xl transition-all">
          <LogOut size={20} />
          <span className="text-xs uppercase tracking-widest">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;