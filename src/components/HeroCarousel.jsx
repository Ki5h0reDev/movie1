import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Play, Plus, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroCarousel = ({ movies }) => {
  if (!movies || movies.length === 0) return null;

  return (
    <div className="relative w-full h-[80vh] md:h-[90vh] bg-dark-navy">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="w-full h-full"
      >
        {movies.map((movie) => {
          const bgUrl = movie.backdrop_path?.startsWith('http')
            ? movie.backdrop_path
            : `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

          return (
            <SwiperSlide key={movie.id}>
              <div className="relative w-full h-full">
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000"
                  style={{ backgroundImage: `url(${bgUrl})` }}
                />
                
                {/* Gradient Overlays for Cinematic Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-dark-navy via-dark-navy/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-navy via-transparent to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 flex items-center">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <motion.div 
                      key={movie.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="max-w-2xl"
                    >
                      <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight drop-shadow-lg">
                        {movie.title}
                      </h1>
                      
                      <div className="flex items-center space-x-4 mb-6 text-sm md:text-base text-gray-300 font-medium">
                        <div className="flex items-center space-x-1 text-yellow-500">
                          <Star className="w-5 h-5 fill-current" />
                          <span>{movie.vote_average?.toFixed(1) || 'N/A'} Recommendation</span>
                        </div>
                        <span>|</span>
                        <span>{movie.release_date?.split('-')[0]}</span>
                        <span>|</span>
                        <div className="flex space-x-2">
                          {movie.genres?.slice(0, 2).map((g, i) => (
                            <span key={i} className="px-2 py-0.5 border border-white/20 rounded-md bg-white/5">
                              {g.name || g}
                            </span>
                          ))}
                        </div>
                      </div>

                      <p className="text-lg text-gray-200 mb-8 line-clamp-3 md:line-clamp-4 drop-shadow-md">
                        {movie.overview}
                      </p>

                      <div className="flex items-center space-x-4">
                        <button className="flex items-center space-x-2 bg-white text-dark-navy px-6 py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors shadow-lg hover:shadow-white/20">
                          <Play className="w-5 h-5 fill-current" />
                          <span>Play Trailer</span>
                        </button>
                        <button className="flex items-center space-x-2 bg-deep-blue/50 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-lg font-bold hover:bg-white/10 hover:neon-glow transition-all">
                          <Plus className="w-5 h-5" />
                          <span>My List</span>
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default HeroCarousel;
