import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Play, Info } from 'lucide-react';

const MovieCard = ({ movie, onPlayTrailer }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Fallback if image path is not complete
  const imgUrl = movie.poster_path?.startsWith('http') 
    ? movie.poster_path 
    : `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <motion.div
      className="relative rounded-xl overflow-hidden cursor-pointer w-full aspect-[2/3] glass bg-dark-navy"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      transition={{ duration: 0.3 }}
    >
      <img
        src={imgUrl}
        alt={movie.title}
        className="object-cover w-full h-full"
      />
      
      {/* Default Gradient Overlay at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-navy via-transparent to-transparent opacity-80" />
      
      {/* Title that shows by default at the bottom */}
      <div className="absolute bottom-0 w-full p-4">
        <h3 className="text-white font-bold text-lg truncate">{movie.title}</h3>
        <div className="flex items-center space-x-2 text-sm text-gray-300">
          <Star className="w-4 h-4 text-yellow-400" />
          <span>{movie.vote_average?.toFixed(1) || 'N/A'}</span>
          <span>•</span>
          <span>{movie.release_date?.split('-')[0] || 'N/A'}</span>
        </div>
      </div>

      {/* Hover Overlay */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute inset-0 bg-deep-blue/95 backdrop-blur-sm p-4 flex flex-col justify-center items-center text-center neon-glow-strong border border-neon-blue/30 rounded-xl"
          >
            <h3 className="text-xl font-bold text-white mb-2">{movie.title}</h3>
            
            <div className="flex flex-wrap justify-center gap-2 mb-3">
              {movie.genres?.map((genre, idx) => (
                <span key={idx} className="text-xs px-2 py-1 bg-neon-blue/20 text-neon-blue rounded-full">
                  {genre.name || genre}
                </span>
              ))}
            </div>
            
            <p className="text-sm text-gray-300 line-clamp-4 mb-4">
              {movie.overview}
            </p>

            <div className="flex space-x-3 w-full px-2">
              <button 
                onClick={(e) => { e.stopPropagation(); onPlayTrailer && onPlayTrailer(movie); }}
                className="flex-1 flex items-center justify-center space-x-2 bg-white text-dark-navy py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Trailer</span>
              </button>
              <button className="flex items-center justify-center p-2 border border-white/30 rounded-lg hover:bg-white/10 transition-colors">
                <Info className="w-5 h-5 text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MovieCard;
