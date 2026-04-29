import React from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { testimonialsData } from '../data' 

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// ── Testmonials ────────────────────────────────────────────────────────────────
const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-blue-500 font-medium uppercase tracking-wide text-sm mb-3">Testimonials</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Feedback</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Slider Container */}
        <div className="relative px-4 md:px-12">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true, el: '.custom-pagination' }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {testimonialsData.map((testimonial, index) => (
              <SwiperSlide key={index} className="h-auto">
                <div className="h-full p-8 flex flex-col bg-slate-800/40 backdrop-blur-md border border-slate-700 rounded-3xl transition-all duration-300 hover:border-blue-500/50">
                  <Quote className="w-10 h-10 text-blue-500/20 mb-6" />
                  
                  <p className="text-slate-300 leading-relaxed italic flex-1 mb-6">
                    "{testimonial.quote}"
                  </p>

                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-blue-500 text-blue-500" />
                    ))}
                  </div>

                  <div>
                    <p className="font-bold text-white text-lg">{testimonial.name}</p>
                    <p className="text-sm text-blue-400 font-medium">{testimonial.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Arrows */}
          <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 border border-slate-700 text-white hover:bg-blue-600 transition-colors hidden md:flex">
            <ChevronLeft size={24} />
          </button>
          <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 border border-slate-700 text-white hover:bg-blue-600 transition-colors hidden md:flex">
            <ChevronRight size={24} />
          </button>

          {/* Custom Pagination Dots */}
          <div className="custom-pagination mt-8 flex justify-center gap-2"></div>
        </div>
      </div>

      {/* Inline styles to customize Swiper's default bullets */}
      <style jsx="true">{`
        .custom-pagination .swiper-pagination-bullet {
          background: #334155;
          opacity: 1;
          width: 10px;
          height: 10px;
        }
        .custom-pagination .swiper-pagination-bullet-active {
          background: #3b82f6;
          width: 25px;
          border-radius: 5px;
          transition: width 0.3s ease;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;