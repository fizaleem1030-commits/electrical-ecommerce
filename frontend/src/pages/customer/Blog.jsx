import React from 'react';
import BlogCard from '/src/components/blog/BlogCard';
import BlogSidebar from '/src/components/blog/BlogSidebar';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "The Future of Cooling with Remote-Controlled Fans",
      date: "February 11, 2024",
      author: "muhammadfasih",
      excerpt: "Embracing Comfort: A Comprehensive Guide to Remote Fans. In the realm of home comfort, remote fans stand as a beacon of convenience...",
      image: "https://images.unsplash.com/photo-1544253303-3665a9f5d30d?q=80&w=600"
    },
    // Add more posts here
  ];

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="container mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8">
          {posts.map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
        <BlogSidebar />
      </div>
    </div>
  );
};

export default Blog;