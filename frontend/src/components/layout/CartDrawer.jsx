import React from 'react';
import { X, Minus, Plus, Trash2, ChevronLeft } from 'lucide-react';
// useCart hook ko access karein
import { useCart } from './CartContext'; 

const CartDrawer = () => {
  // Context se zaroori functions nikaalein
  const { cartItems, isCartOpen, closeCart, removeFromCart, updateQuantity } = useCart();

  const subtotal = cartItems.reduce((acc, item) => acc + (item.discount_price || item.price) * item.quantity, 0);

  return (
    <>
      {/* Overlay: Taaki peechay click karne se cart band ho jaye */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/40 z-[60] transition-opacity" onClick={closeCart} />
      )}

      {/* Drawer Panel */}
      <div className={`fixed top-0 right-0 h-full w-[350px] sm:w-[400px] bg-white shadow-2xl z-[70] transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header: Orange Theme (Matches your request) */}
        <div className="bg-orange-500 p-5 flex items-center justify-between shadow-md">
          <button onClick={closeCart} className="text-white hover:scale-110 transition">
            <ChevronLeft size={24} strokeWidth={3} />
          </button>
          <h2 className="text-white font-black text-xl uppercase tracking-tighter">My Cart</h2>
          <div className="w-6" /> 
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 h-[calc(100vh-260px)]">
          {cartItems.length === 0 ? (
            <div className="text-center mt-20 text-gray-400 font-bold uppercase text-xs italic">Your cart is empty</div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 border-b border-gray-100 py-5 items-center">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-contain bg-gray-50 rounded-lg" />
                
                <div className="flex-1">
                  <h4 className="text-sm font-black text-slate-900 uppercase leading-tight mb-2">{item.name}</h4>
                  
                  <div className="flex items-center gap-4">
                    {/* Quantity Controls: Yahan + aur - buttons functional hain */}
                    <div className="flex items-center border-2 border-gray-200 rounded-md">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 px-2 hover:bg-gray-100 text-slate-900 font-bold disabled:opacity-30"
                        disabled={item.quantity <= 1} // 1 se kam nahi hoga
                      >
                        <Minus size={14} strokeWidth={3} />
                      </button>
                      
                      <span className="px-2 text-sm font-black text-slate-900">{item.quantity}</span>
                      
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 px-2 hover:bg-gray-100 text-slate-900 font-bold"
                      >
                        <Plus size={14} strokeWidth={3} />
                      </button>
                    </div>
                    
                    <span className="text-md font-black text-orange-600 italic">
                      Rs {(item.discount_price || item.price).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Delete Button: Cart se item bilkul nikaalne ke liye */}
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-gray-300 hover:text-red-600 transition p-2"
                >
                  <Trash2 size={18} strokeWidth={2.5} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Area */}
        <div className="absolute bottom-0 left-0 w-full p-6 bg-white border-t-2 border-gray-100 space-y-3 shadow-inner">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-500 font-black uppercase text-xs tracking-widest">Subtotal:</span>
            <span className="text-slate-900 font-black text-2xl tracking-tighter">
               Rs {subtotal.toLocaleString()}
            </span>
          </div>
          
          <button className="w-full bg-orange-500 hover:bg-slate-900 text-white font-black py-4 rounded-lg uppercase text-sm tracking-widest transition-all shadow-lg active:scale-95">
            View Cart
          </button>
          
          <button className="w-full bg-slate-900 hover:bg-orange-500 text-white font-black py-4 rounded-lg uppercase text-sm tracking-widest transition-all shadow-lg active:scale-95">
            Checkout
          </button>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;