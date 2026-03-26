import React from 'react';
import { Eye, Package, Clock, CheckCircle, Search, Filter } from 'lucide-react';

const OrderList = () => {
  // Temporary data for styling
  const orders = [
    { id: '#ORD-9921', customer: 'Ahmed Khan', date: '12 Mar 2024', total: 'Rs. 15,500', status: 'Pending' },
    { id: '#ORD-9920', customer: 'Sara Ali', date: '11 Mar 2024', total: 'Rs. 8,200', status: 'Processing' },
    { id: '#ORD-9919', customer: 'Bilal Sheikh', date: '10 Mar 2024', total: 'Rs. 22,000', status: 'Shipped' },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending': return 'bg-orange-100 text-orange-600';
      case 'Processing': return 'bg-blue-100 text-blue-600';
      case 'Shipped': return 'bg-green-100 text-green-600';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic">Order Management</h1>
          <p className="text-slate-500 font-bold text-sm">Track and manage your customer sales</p>
        </div>
        
        {/* Search & Filter */}
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
            <input type="text" placeholder="Search orders..." className="pl-10 pr-4 py-2 bg-white border-2 border-slate-100 rounded-xl outline-none focus:border-orange-500 font-bold text-sm" />
          </div>
          <button className="bg-white border-2 border-slate-100 p-2 rounded-xl text-slate-600 hover:border-orange-500 transition-all">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-5 text-xs font-black uppercase text-slate-400 tracking-widest">Order ID</th>
              <th className="p-5 text-xs font-black uppercase text-slate-400 tracking-widest">Customer</th>
              <th className="p-5 text-xs font-black uppercase text-slate-400 tracking-widest">Date</th>
              <th className="p-5 text-xs font-black uppercase text-slate-400 tracking-widest">Total Amount</th>
              <th className="p-5 text-xs font-black uppercase text-slate-400 tracking-widest">Status</th>
              <th className="p-5 text-xs font-black uppercase text-slate-400 tracking-widest text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-5 font-black text-slate-900">{order.id}</td>
                <td className="p-5 font-bold text-slate-600">{order.customer}</td>
                <td className="p-5 font-bold text-slate-400 italic text-sm">{order.date}</td>
                <td className="p-5 font-black text-slate-900">{order.total}</td>
                <td className="p-5">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${getStatusStyle(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-5 text-center">
                  <button className="text-slate-400 hover:text-orange-500 transition-colors inline-flex items-center gap-1 font-black text-[10px] uppercase">
                    <Eye size={16} /> View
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

export default OrderList;