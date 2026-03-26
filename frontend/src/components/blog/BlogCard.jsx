import React from 'react';
import { Link } from 'react-router-dom'; // Link import karna zaroori hai

const BlogCard = ({ post }) => {
  return (
    <div className="flex flex-col md:flex-row gap-8 mb-16 group">
      {/* Image with Link */}
      <Link to={`/blog/${post.id}`} className="w-full md:w-1/3 overflow-hidden rounded-lg">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-auto object-cover transform group-hover:scale-105 transition duration-500 cursor-pointer"
        />
      </Link>
      
      {/* Content */}
      <div className="w-full md:w-2/3">
        {/* Title with Link */}
        <Link to={`/blog/${post.id}`}>
          <h2 className="text-2xl font-bold text-slate-800 hover:text-orange-500 transition-colors cursor-pointer mb-2">
            {post.title}
          </h2>
        </Link>
        
        <div className="text-sm text-gray-400 mb-4">
          {post.date} • by {post.author}
        </div>
        
        <p className="text-gray-500 italic mb-4">{post.excerpt}</p>
        
        {/* Read More Link */}
        <Link 
          to={`/blog/${post.id}`} 
          className="text-orange-600 font-bold uppercase text-xs border-b-2 border-orange-100 hover:border-orange-500 transition-all pb-1"
        >
          Read More
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;