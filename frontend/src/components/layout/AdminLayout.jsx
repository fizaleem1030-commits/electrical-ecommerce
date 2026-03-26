import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from "/src/pages/admin/Sidebar";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Left Side: Sidebar */}
      <Sidebar />

      {/* Right Side: Dynamic Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* Top Header Placeholder (Optional) */}
        <div className="flex justify-end mb-8">
           <div className="flex items-center gap-4">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest italic text-right">
                Logged in as <br /> <span className="text-slate-900 not-italic">Super Admin</span>
              </span>
              <div className="w-12 h-12 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="admin" />
              </div>
           </div>
        </div>

        <Outlet /> 
      </main>
    </div>
  );
};

export default AdminLayout;