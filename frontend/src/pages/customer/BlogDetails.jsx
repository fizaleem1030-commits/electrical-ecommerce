import React, { useState } from 'react';
import { Calendar, User, Tag, MessageCircle, ChevronRight } from 'lucide-react';
import BlogSidebar from '/src/components/blog/BlogSidebar';

const BlogDetails = () => {
  // 1. Comments State
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "Asad",
      date: "2 seconds ago",
      text: "Remote Fan is energy saving",
      avatar: null 
    }
  ]);

  // 2. Form Input State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Input change handler
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Form Submit Logic
  const handleCommentSubmit = (e) => {
    e.preventDefault();
    
    // Validation: Agar message ya name khali ho
    if (!formData.name.trim() || !formData.message.trim()) {
      alert("Please enter both name and message.");
      return;
    }

    // Naya comment object
    const newComment = {
      id: Date.now(), // Unique ID generation
      author: formData.name,
      date: "Just now",
      text: formData.message,
      avatar: null
    };

    // State update: Purane comments + naya comment
    setComments([...comments, newComment]);

    // Form khali (reset) karna
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-white min-h-screen py-10">
      <div className="container mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Blog Content */}
        <div className="lg:col-span-8">
          
          <header className="mb-8">
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-snug mb-6">
              Embracing Comfort: A Comprehensive Guide to Remote Fans
            </h1>
            
            <div className="flex flex-wrap items-center text-[11px] font-bold text-gray-400 gap-4 uppercase tracking-[0.1em] border-b border-gray-100 pb-6">
              <span className="flex items-center gap-1.5"><Calendar size={14} className="text-orange-500"/> February 11, 2024</span>
              <span className="flex items-center gap-1.5"><User size={14} className="text-orange-500"/> by muhammadfasih</span>
              <span className="flex items-center gap-1.5"><Tag size={14} className="text-orange-500"/> Uncategorized</span>
              <span className="flex items-center gap-1.5"><MessageCircle size={14} className="text-orange-500"/> {comments.length} Comments</span>
            </div>
          </header>

          <div className="bg-gray-100 rounded-xl mb-10 h-64 md:h-96 flex items-center justify-center border border-gray-200">
              <span className="text-gray-400 italic text-sm">Main Banner Image Here</span>
          </div>

          <article className="prose prose-slate max-w-none text-gray-600 leading-[1.8] mb-16">
            <h2 className="text-2xl font-black text-slate-800 mb-4">Unveiling the Magic: What Makes Remote Fans Stand Out?</h2>
            <p className="mb-8">
              Imagine controlling the airflow in your room without leaving your seat – that's the magic of remote fans...
            </p>
          </article>

          {/* Comments List Section */}
          <section className="mt-16 border-t border-gray-100 pt-10">
            <h3 className="text-xl font-bold text-slate-900 mb-8">
              {comments.length} Comments
            </h3>
            
            <div className="space-y-10">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-4 items-start animate-fadeIn">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0 flex items-center justify-center">
                    <User className="text-gray-400" size={24} />
                  </div>
                  
                  <div className="flex-1 border-b border-gray-100 pb-8">
                    <h4 className="font-bold text-slate-800 italic">{comment.author}</h4>
                    <p className="text-[11px] text-gray-400 mb-3 uppercase tracking-wider">{comment.date}</p>
                    <p className="text-gray-600 text-sm mb-4">{comment.text}</p>
                    <button className="text-xs font-bold text-gray-400 hover:text-orange-500 transition-colors uppercase tracking-wider">
                      Reply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Leave a Reply Form */}
          <section className="mt-16">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Leave a Reply</h3>
            <p className="text-sm text-gray-400 mb-8">Your email address will not be published.</p>
            
            <form onSubmit={handleCommentSubmit} className="space-y-6">
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Message *" 
                rows="6" 
                className="w-full border border-gray-200 rounded-sm p-4 focus:border-slate-400 outline-none transition-all text-sm"
                required
              ></textarea>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Name *" 
                  className="w-full border border-gray-200 rounded-sm p-3 outline-none focus:border-slate-400 text-sm" 
                  required
                />
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email" 
                  className="w-full border border-gray-200 rounded-sm p-3 outline-none focus:border-slate-400 text-sm" 
                />
              </div>
              
              <button 
                type="submit"
                className="bg-[#1e4db7] hover:bg-slate-900 text-white font-bold py-2.5 px-8 rounded-full transition-all uppercase text-[11px] tracking-widest shadow-md"
              >
                Submit
              </button>
            </form>
          </section>
        </div>

        <BlogSidebar />
      </div>
    </div>
  );
};

export default BlogDetails;