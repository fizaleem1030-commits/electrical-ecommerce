import React from 'react';
import { Search } from 'lucide-react';

const BlogSidebar = () => {
  const recentPosts = [
    "The Future of Cooling with Remote-Controlled Fans",
    "Why LED TVs Are Dominating the Home Theater Scene",
    "How the Latest Generator Tech Turns Any Area into a Paradise"
  ];

  return (
    <aside className="lg:col-span-4 space-y-12">
      {/* Search */}
      <div className="relative group">
        <input 
          type="text" 
          placeholder="Search ..." 
          className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-5 pr-12 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
        />
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500" size={20} />
      </div>

      {/* Recent Posts */}
      <div>
        <h3 className="text-lg font-black text-slate-900 mb-6 relative inline-block">
          Recent Posts
          <span className="absolute -bottom-2 left-0 w-12 h-1 bg-orange-500"></span>
        </h3>
        <ul className="space-y-5">
          {recentPosts.map((title, index) => (
            <li key={index} className="group">
              <a href="#" className="text-gray-600 group-hover:text-orange-500 transition-colors text-[15px] font-medium leading-snug block">
                {title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-lg font-black text-slate-900 mb-6 relative inline-block">
          Categories
          <span className="absolute -bottom-2 left-0 w-12 h-1 bg-orange-500"></span>
        </h3>
        <ul className="space-y-3">
          <li>
            <a href="#" className="text-gray-600 hover:text-orange-500 font-medium text-[15px]">
              Uncategorized (3)
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default BlogSidebar;