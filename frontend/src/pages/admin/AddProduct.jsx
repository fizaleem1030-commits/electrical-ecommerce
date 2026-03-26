import React, { useState } from 'react';
import { Upload, Plus, X, Trash2, Image as ImageIcon } from 'lucide-react';
import CategoryModal from './CategoryModal'; 

const AddProduct = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // 1. Multiple Images State (Preview ke liye)
  const [images, setImages] = useState([]);
  
  // 2. Technical Features State
  const [features, setFeatures] = useState(['']);

  // 3. Product Benefits State (Frontend ke 3 boxes ke liye)
  const [benefits, setBenefits] = useState([
    { title: 'Energy Efficiency', desc: 'Save on electricity bills with our BLDC motor.' },
    { title: 'Convenience', desc: 'Control your fan effortlessly with the smart remote.' },
    { title: 'Durability', desc: 'Built with high-quality materials.' }
  ]);

  const [productData, setProductData] = useState({
    name: '', price: '', discount_price: '', category: 'Fans', sku: '', description: '',
  });

  const handleChange = (e) => {
    setProductData({ ...productData, [e.target.name]: e.target.value });
  };

  // Image Handlers
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => URL.createObjectURL(file));
    setImages([...images, ...newImages]);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  // Features Handlers
  const handleFeatureChange = (index, value) => {
    const updatedFeatures = [...features];
    updatedFeatures[index] = value;
    setFeatures(updatedFeatures);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20 relative">
      {/* Header */}
      <div className="flex justify-between items-end border-b pb-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic">Add New Product</h1>
          <p className="text-slate-500 font-bold text-sm italic tracking-tight">Syncing with customer product display</p>
        </div>
        <button className="bg-orange-500 text-white px-10 py-3 rounded-xl font-black uppercase text-sm shadow-lg hover:bg-slate-900 transition-all">
          Save Product
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          
          {/* Basic Information Section */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-4">
            <h3 className="font-black text-slate-900 uppercase text-xs tracking-widest border-l-4 border-orange-500 pl-3">Basic Information</h3>
            <div className="space-y-4">
                <input type="text" name="name" onChange={handleChange} placeholder="Product Name (e.g. Remote Fan AC/DC)" className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-xl font-bold outline-none focus:border-orange-500" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" name="price" onChange={handleChange} placeholder="Price (Rs)" className="bg-slate-50 border-2 border-slate-100 p-4 rounded-xl font-bold" />
                  <input type="number" name="discount_price" onChange={handleChange} placeholder="Discount Price" className="bg-slate-50 border-2 border-slate-100 p-4 rounded-xl font-bold text-orange-600" />
                </div>
                <textarea rows="3" name="description" onChange={handleChange} placeholder="Main Description..." className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-xl font-bold italic outline-none focus:border-orange-500"></textarea>
            </div>
          </div>

          {/* Product Benefits Section (For the 3 Highlight Boxes) */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
            <h3 className="font-black text-slate-900 uppercase text-xs tracking-widest border-l-4 border-orange-500 pl-3">Product Benefits (3 Card Display)</h3>
            <div className="grid grid-cols-1 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="p-4 bg-slate-50 rounded-2xl border-2 border-slate-100 space-y-2">
                  <input 
                    value={benefit.title} 
                    onChange={(e) => {
                      const newBenefits = [...benefits];
                      newBenefits[index].title = e.target.value;
                      setBenefits(newBenefits);
                    }}
                    className="w-full bg-transparent font-black text-orange-600 uppercase text-xs outline-none" 
                    placeholder="Benefit Title"
                  />
                  <textarea 
                    value={benefit.desc}
                    onChange={(e) => {
                      const newBenefits = [...benefits];
                      newBenefits[index].desc = e.target.value;
                      setBenefits(newBenefits);
                    }}
                    className="w-full bg-transparent text-slate-500 text-sm font-bold italic outline-none resize-none" 
                    placeholder="Short Description"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Technical Features Section */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-black text-slate-900 uppercase text-xs tracking-widest">Technical Features</h3>
              <button type="button" onClick={() => setFeatures([...features, ''])} className="text-orange-600 font-black text-[10px] uppercase flex items-center gap-1"><Plus size={14} /> Add</button>
            </div>
            {features.map((feature, index) => (
              <div key={index} className="flex gap-2">
                <input value={feature} onChange={(e) => handleFeatureChange(index, e.target.value)} className="flex-1 bg-slate-50 border-2 border-slate-100 p-4 rounded-xl font-bold outline-none focus:border-orange-500" placeholder="e.g. 99.9% Copper winding" />
                <button type="button" onClick={() => setFeatures(features.filter((_, i) => i !== index))} className="text-red-400 hover:text-red-600"><Trash2 size={20}/></button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Media & Meta */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-6">Product Media</h3>
            
            {/* Multi-Image Grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {images.map((img, index) => (
                <div key={index} className="relative aspect-square rounded-2xl overflow-hidden border-2 border-slate-100 group">
                  <img src={img} className="w-full h-full object-cover" alt="preview" />
                  <button onClick={() => removeImage(index)} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><X size={12} /></button>
                  {index === 0 && <span className="absolute bottom-1 left-1 bg-orange-500 text-[8px] text-white font-black px-2 py-0.5 rounded">MAIN</span>}
                </div>
              ))}
              
              <label className="aspect-square border-4 border-dashed border-slate-100 rounded-2xl flex flex-col items-center justify-center text-slate-300 hover:text-orange-500 hover:border-orange-200 transition-all cursor-pointer">
                <input type="file" multiple onChange={handleImageChange} className="hidden" />
                <Upload size={24} />
                <span className="font-black text-[8px] uppercase mt-2">Add Photo</span>
              </label>
            </div>
            <p className="text-[9px] text-slate-400 font-bold italic text-center">First image will be the main cover.</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-slate-400">Category</label>
              <div className="flex gap-2">
                <select name="category" onChange={handleChange} className="flex-1 bg-slate-50 border-2 border-slate-100 p-4 rounded-xl font-bold outline-none focus:border-orange-500">
                  <option>Remote Fans</option>
                  <option>Exhaust Fans</option>
                </select>
                <button type="button" onClick={() => setIsModalOpen(true)} className="bg-slate-900 text-white p-4 rounded-xl hover:bg-orange-500 transition-colors shadow-md"><Plus size={20} /></button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-slate-400">SKU Code</label>
              <input type="text" name="sku" onChange={handleChange} placeholder="GOLDEN-01" className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-xl font-bold outline-none focus:border-orange-500" />
            </div>
          </div>
        </div>
      </div>

      <CategoryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default AddProduct;