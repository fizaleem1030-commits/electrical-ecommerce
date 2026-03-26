import React from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '/src/components/products/ProductCard';

const CategoryPage = () => {
  const { categoryName } = useParams(); // URL se "sufi-fans" milega

  // Sample data (As per image_222996.png)
  const products = [
    { 
      id: 101, 
      name: "SUFI CROWN MODEL", 
      price: 8500, 
      discount_price: 7900, 
      image: "URL_TO_FAN_IMAGE", 
      is_sale: true 
    }
  ];

  return (
    <div className="container mx-auto px-6 py-10">
      {/* Breadcrumbs */}
      <nav className="text-sm text-gray-500 mb-4">
        Home » Shop » <span className="capitalize">{categoryName.replace('-', ' ')}</span>
      </nav>

      <h1 className="text-4xl font-bold text-slate-900 mb-8 capitalize">
        Category: {categoryName.replace('-', ' ')}
      </h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-1/4">
          <div className="border p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-4 border-b pb-2">Product categories</h3>
            <select className="w-full p-2 border rounded">
              <option>Sufi Fans</option>
            </select>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="w-full md:w-3/4">
          <div className="flex justify-between items-center mb-6 text-sm text-gray-600">
            <span>Showing the single result</span>
            <select className="border p-1 outline-none">
              <option>Sort by latest</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default CategoryPage;