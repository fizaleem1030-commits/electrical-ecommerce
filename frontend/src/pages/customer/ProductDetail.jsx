import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '/src/components/layout/CartContext'; // Path check karlein: ../context/ ya ../components/layout/
import { Minus, Plus, ShoppingCart, CheckCircle2 } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const { cartItems, addToCart, updateQuantity } = useCart(); 
  
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  // Product Data
  const product = {
    id: id,
    name: "Remote Fan AC/DC",
    price: 9500,
    discount_price: 8500,
    sku: "golden",
    category: "Remote Fans",
    description: "Experience unparalleled comfort with our Remote AC/DC Fan, equipped with a super energy-efficient BLDC motor. This fan features a 99.9% copper winding motor, ensuring both efficiency and longevity.",
    benefits: [
      { title: "Energy Efficiency", detail: "Save on electricity bills with our BLDC motor." },
      { title: "Convenience", detail: "Control your fan effortlessly with the smart remote." },
      { title: "Durability", detail: "Built with high-quality materials including imported double ball bearings." }
    ],
    features: [
      "Super Energy Efficient BLDC motor",
      "Brand: Sufi",
      "99.9% Copper winding motor",
      "German Imported Silicon Electric Steel Sheet Armature",
      "Imported Double ball bearings",
      "Highest service value (Air Delivery/Watt)",
      "2 Years Motor Warranty"
    ],
    images: ["/fan1.jpg", "/fan2.jpg", "/fan3.jpg"] // Apni images ka sahi path yahan likhein
  };

  // 1. SYNC LOGIC: Jab Cart Drawer se quantity badle, toh page par bhi badle
  useEffect(() => {
    const itemInCart = cartItems.find((item) => item.id === id);
    if (itemInCart) {
      setQuantity(itemInCart.quantity);
    }
  }, [cartItems, id]);

  // 2. FIXED HANDLER: Jo UI aur Context dono ko update karega
  const handleQuantityChange = (newQty) => {
    if (newQty < 1) return;

    // Local state hamesha update karein taaki UI foran change ho
    setQuantity(newQty);

    // Agar item cart mein pehle se hai, toh context ko update karein
    const itemInCart = cartItems.find((item) => item.id === id);
    if (itemInCart) {
      updateQuantity(id, newQty);
    }
  };

  return (
    <div className="bg-[#f9fafb] min-h-screen">
      <div className="container mx-auto px-4 py-8 md:px-12">
        {/* Breadcrumbs */}
        <nav className="text-xs text-gray-400 mb-6 uppercase tracking-widest font-bold">
          Home / {product.category} / <span className="text-slate-900">{product.name}</span>
        </nav>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* LEFT: Image Gallery */}
            <div className="p-6 md:p-10 flex flex-col md:flex-row gap-6 border-r border-gray-50">
              <div className="flex flex-row md:flex-col gap-3 order-2 md:order-1">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-16 h-16 md:w-20 md:h-20 border-2 rounded-xl overflow-hidden transition-all ${selectedImage === idx ? 'border-orange-500 shadow-md' : 'border-gray-100 hover:border-gray-300'}`}
                  >
                    <img src={img} className="w-full h-full object-contain p-1" alt="thumb" />
                  </button>
                ))}
              </div>
              <div className="flex-1 bg-gray-50 rounded-2xl p-4 flex items-center justify-center relative order-1 md:order-2 aspect-square">
                <span className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-black px-2 py-1 rounded">-11%</span>
                <img src={product.images[selectedImage]} className="max-h-full object-contain" alt="main" />
              </div>
            </div>

            {/* RIGHT: Product Info */}
            <div className="p-6 md:p-10 space-y-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-2 tracking-tight uppercase">
                  {product.name}
                </h1>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-gray-400 line-through text-lg font-bold">Rs {product.price.toLocaleString()}</span>
                  <span className="text-3xl font-black text-orange-600">Rs {product.discount_price.toLocaleString()}</span>
                </div>
              </div>

              <p className="text-gray-500 text-sm leading-relaxed border-l-4 border-orange-500 pl-4 italic">
                {product.description}
              </p>

              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-6">
                  {/* Quantity Selector */}
                  <div className="flex items-center border-2 border-gray-100 rounded-xl bg-gray-50 overflow-hidden">
                    <button 
                      onClick={() => handleQuantityChange(quantity - 1)} 
                      className="p-4 hover:bg-white transition text-slate-900"
                    >
                      <Minus size={18} strokeWidth={3} />
                    </button>
                    
                    <span className="px-6 font-black text-lg text-slate-900">{quantity}</span>
                    
                    <button 
                      onClick={() => handleQuantityChange(quantity + 1)} 
                      className="p-4 hover:bg-white transition text-slate-900"
                    >
                      <Plus size={18} strokeWidth={3} />
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => addToCart({ ...product, quantity })}
                    className="flex-1 bg-slate-900 hover:bg-orange-500 text-white py-4 px-8 rounded-xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-lg active:scale-95"
                  >
                    <ShoppingCart size={20} /> Add To Cart
                  </button>
                </div>

                <div className="text-[11px] font-bold text-gray-400 space-y-1 uppercase tracking-tighter">
                  <p>SKU: <span className="text-slate-900">{product.sku}</span></p>
                  <p>Category: <span className="text-slate-900">{product.category}</span></p>
                </div>

                {/* Safe Checkout Badge */}
                <div className="pt-4 border-t border-gray-100">
                   <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Guaranteed Safe Checkout</p>
                   <div className="flex gap-2 opacity-50 grayscale hover:grayscale-0 transition-all cursor-default">
                      <div className="w-10 h-6 bg-gray-200 rounded"></div>
                      <div className="w-10 h-6 bg-gray-200 rounded"></div>
                      <div className="w-10 h-6 bg-gray-200 rounded"></div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Tabs */}
          <div className="border-t border-gray-50 p-8 md:p-12 bg-white">
            <div className="max-w-4xl space-y-12">
              <section>
                <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tighter border-b-4 border-orange-500 inline-block">Product Benefits</h2>
                <div className="grid md:grid-cols-3 gap-6 mt-6">
                  {product.benefits.map((b, i) => (
                    <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow">
                      <h4 className="font-black text-xs uppercase text-orange-600 mb-2">{b.title}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed font-bold italic">{b.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tighter border-b-4 border-slate-900 inline-block">Technical Features</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12 mt-6">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs text-gray-600 font-bold italic group">
                      <CheckCircle2 size={16} className="text-orange-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      {f}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;