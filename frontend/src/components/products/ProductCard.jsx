import React from 'react';
import { Link } from 'react-router-dom'; // Link import karein
import { ShoppingCart } from 'lucide-react';
import { useCart } from '/src/components/layout/CartContext'; 

const ProductCard = ({ product }) => {
  const { addToCart } = useCart(); 

  return (
    <div className="bg-white group rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300">
      
      {/* 1. Image par Link lagaya gaya hai */}
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
        {/* Sale Badge */}
        {(product.sale_percentage || product.discount_price) && (
          <span className="absolute top-3 left-3 bg-[#FFD700] text-slate-900 text-[10px] font-bold px-2 py-1 rounded z-10">
            Sale!
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* 2. Product Name par Link lagaya gaya hai */}
        <Link to={`/product/${product.id}`}>
          <h3 className="text-slate-800 font-bold text-sm mb-1 truncate uppercase hover:text-orange-500 transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-2 mb-4">
          <span className="text-slate-900 font-black">
            Rs. {product.discount_price || product.price}
          </span>
          {product.discount_price && (
            <span className="text-gray-400 line-through text-xs italic">
              Rs. {product.price}
            </span>
          )}
        </div>

        {/* Add to Cart Button remains functional */}
        <button 
          onClick={(e) => {
            e.preventDefault(); // Click event ko detail page par jane se rokne ke liye
            addToCart(product);
          }}
          className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-orange-500 transition-colors"
        >
          <ShoppingCart size={16} /> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;