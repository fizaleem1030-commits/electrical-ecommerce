import React from 'react';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Sales', value: 'Rs 150,000', color: 'bg-green-500' },
    { label: 'Pending Orders', value: '12', color: 'bg-orange-500' },
    { label: 'Total Products', value: '45', color: 'bg-blue-500' },
    { label: 'Active Users', value: '1,200', color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Overview</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">{stat.label}</p>
            <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
            <div className={`h-1 w-10 ${stat.color} mt-4 rounded-full`}></div>
          </div>
        ))}
      </div>

      {/* Recent Activity / Table placeholder */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
        <h2 className="text-xl font-black text-slate-900 mb-6 uppercase tracking-tight">Recent Orders</h2>
        <div className="text-center py-10 text-slate-400 italic font-bold">No recent orders to show.</div>
      </div>
    </div>
  );
};

export default AdminDashboard;