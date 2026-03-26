import React from 'react';
import { X, FolderPlus } from 'lucide-react';

const CategoryModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="p-6 border-b flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2 rounded-lg text-white">
              <FolderPlus size={20} />
            </div>
            <h2 className="font-black text-slate-900 uppercase tracking-tight">Add Category</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-900 transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase text-slate-400 tracking-widest">Category Name</label>
            <input 
              type="text" 
              placeholder="e.g. Smart Lighting" 
              className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-xl focus:border-orange-500 outline-none font-bold"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase text-slate-400 tracking-widest">Display Icon/Image</label>
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center hover:border-orange-300 cursor-pointer transition-all">
              <p className="text-[10px] font-bold text-slate-400 uppercase italic">Click to upload icon</p>
            </div>
          </div>

          <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-orange-500 transition-all shadow-lg">
            Create Category
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryModal;