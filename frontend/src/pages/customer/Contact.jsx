import React from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

const Contact = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="bg-slate-900 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
          Get in <span className="text-orange-500">Touch</span>
        </h1>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto px-6 italic">
          Aleem Kasuri Electro Hub — We are here to help you with all your
          electrical needs. Reach out to us via any of the methods below.
        </p>
      </div>

      <div className="container mx-auto px-6 -mt-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information Cards */}
          <div className="lg:col-span-1 space-y-6">
            {/* Phone Card */}
            <div className="bg-white p-8 rounded-xl shadow-sm border-b-4 border-orange-500 hover:shadow-md transition">
              <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center text-orange-600 mb-4">
                <Phone size={24} />
              </div>
              <h3 className="font-bold text-xl text-slate-900 mb-2">Call Us</h3>
              <p className="text-gray-600 font-medium">0305-4093716</p>
              <p className="text-gray-600 font-medium">0322-4877872</p>
            </div>

            {/* Email Card */}
            <div className="bg-white p-8 rounded-xl shadow-sm border-b-4 border-slate-900 hover:shadow-md transition">
              <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center text-slate-900 mb-4">
                <Mail size={24} />
              </div>
              <h3 className="font-bold text-xl text-slate-900 mb-2">
                Email Us
              </h3>
              <p className="text-gray-600">alifallah@gmail.com</p>
            </div>

            {/* Address Card */}
            <div className="bg-white p-8 rounded-xl shadow-sm border-b-4 border-orange-500 hover:shadow-md transition">
              <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center text-orange-600 mb-4">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold text-xl text-slate-900 mb-2">
                Location
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Block 60, House 03, FG Wafaqi Colony,
                <br />
                Johar Town, Lahore, Pakistan.
              </p>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="lg:col-span-2 bg-white p-10 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              Send Us a Message <Send className="text-orange-500" size={20} />
            </h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="email@example.com"
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
              <div className="md:col-span-2 flex flex-col gap-2">
                <label className="text-sm font-bold text-gray-700">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="How can we help?"
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
              <div className="md:col-span-2 flex flex-col gap-2">
                <label className="text-sm font-bold text-gray-700">
                  Your Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Write your message here..."
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                ></textarea>
              </div>
              <button className="md:col-span-2 bg-slate-900 text-white font-bold py-4 rounded-lg hover:bg-orange-500 transition-all duration-300 shadow-lg">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Operating Hours Section */}
        <div className="mt-12 bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="bg-gray-100 p-3 rounded-lg text-slate-900">
              <Clock size={32} />
            </div>
            <div>
              <h4 className="font-bold text-lg text-slate-900">
                Operating Hours
              </h4>
              <p className="text-gray-500">
                Visit us or call during business hours
              </p>
            </div>
          </div>
          <div className="text-slate-800 font-semibold">
            <span className="text-orange-500">Monday - Saturday:</span> 10:00 AM
            – 8:00 PM
          </div>
        </div>

        {/* Google Maps Section */}
        
        <div className="mt-12 w-full h-[450px] rounded-xl overflow-hidden shadow-lg border border-gray-200">
            <iframe
              title="AK ElectroHub Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.4157143494883!2d74.2882143!3d31.4577893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190143e8080808%3A0x8080808080808080!2sWafaqi%20Colony%20Johar%20Town%2C%20Lahore!5e0!3m2!1sen!2spk!4v1709848000000!5m2!1sen!2spk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
        </div>
        

        {/* Optional: Simple Address Bar below map like your screenshot */}
        <div className="bg-slate-900 text-white py-4 px-6 rounded-b-xl flex flex-col md:flex-row justify-between items-center text-sm gap-4">
          <p>
            <strong>Mob:</strong> 0305-4093716 | 0322-4877872
          </p>
          <p>
            <strong>Email:</strong> alifallah@gmail.com
          </p>
          <p>
            <strong>Address:</strong> Block 60, House 03, FG Wafaqi Colony,
            Johar Town, Lahore
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
