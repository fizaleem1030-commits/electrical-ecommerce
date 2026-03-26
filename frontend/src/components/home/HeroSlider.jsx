import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      title: "Premium LED TV",
      subtitle: "Wholesale of Appliances and LED",
      image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=2070", // Replace with your image
      buttonText: "Click Here"
    },
    {
      id: 2,
      title: "Sufi Energy Saving Fans",
      subtitle: "Experience the cool breeze with less power",
      image: "https://images.unsplash.com/photo-1565151443833-29bf2ba5dd8d?q=80&w=2000",
      buttonText: "Shop Now"
    }
  ];

  return (
    <div className="w-full h-[500px] md:h-[600px]">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div 
              className="relative w-full h-full bg-cover bg-center flex items-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-black/20"></div>
              
              <div className="container mx-auto px-10 relative z-10">
                <div className="max-w-xl text-white">
                  <h2 className="text-xl md:text-2xl font-medium mb-2 drop-shadow-md">
                    {slide.subtitle}
                  </h2>
                  <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <button className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-orange-500 hover:text-white transition-all duration-300">
                    {slide.buttonText}
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;