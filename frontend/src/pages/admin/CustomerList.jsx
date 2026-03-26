import React from 'react';
import { User, Mail, MapPin, ShoppingBag, MoreVertical } from 'lucide-react';

const CustomerList = () => {
  // Demo Data
  const customers = [
    { id: 1, name: 'Zeeshan Ali', email: 'zeeshan@example.com', location: 'Lahore', orders: 5, totalSpent: 'Rs. 45,000' },
    { id: 2, name: 'Fatima Noor', email: 'fatima@example.com', location: 'Karachi', orders: 2, totalSpent: 'Rs. 12,300' },
    { id: 3, name: 'Usman Pirzada', email: 'usman@example.com', location: 'Islamabad', orders: 12, totalSpent: 'Rs. 110,500' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header section with branding style */}
      <div className="border-b pb-6">
        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic">Customer Directory</h1>
        <p className="text-slate-500 font-bold text-sm italic">Manage your relationship with your buyers</p>
      </div>

      {/* Stats Cards for Customers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-orange-500 p-3 rounded-2xl text-white"><User size={24} /></div>
          <div>
            <p className="text-xs font-black text-slate-400 uppercase">Total Customers</p>
            <p className="text-2xl font-black text-slate-900">1,240</p>
          </div>
        </div>
      </div>

      {/* Customer Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-5 text-xs font-black uppercase text-slate-400 tracking-widest">Customer Name</th>
              <th className="p-5 text-xs font-black uppercase text-slate-400 tracking-widest">Contact Info</th>
              <th className="p-5 text-xs font-black uppercase text-slate-400 tracking-widest text-center">Total Orders</th>
              <th className="p-5 text-xs font-black uppercase text-slate-400 tracking-widest">Total Spent</th>
              <th className="p-5 text-xs font-black uppercase text-slate-400 tracking-widest text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {customers.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50/50 transition-all">
                <td className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center font-black text-slate-400">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-black text-slate-900">{user.name}</p>
                      <div className="flex items-center gap-1 text-slate-400 text-[10px] font-bold uppercase">
                        <MapPin size={10} /> {user.location}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-5">
                  <div className="flex items-center gap-2 text-slate-600 font-bold text-sm underline decoration-orange-300">
                    <Mail size={14} /> {user.email}
                  </div>
                </td>
                <td className="p-5 text-center">
                  <span className="bg-slate-900 text-white px-3 py-1 rounded-full text-[10px] font-black tracking-widest">
                    {user.orders} ORDERS
                  </span>
                </td>
                <td className="p-5 font-black text-slate-900">{user.totalSpent}</td>
                <td className="p-5 text-center">
                  <button className="text-slate-300 hover:text-orange-500 transition-colors">
                    <MoreVertical size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerList;