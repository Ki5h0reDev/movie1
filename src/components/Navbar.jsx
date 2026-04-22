import React, { useState, useEffect } from 'react';
import { Search, Film, Home, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark-navy/90 backdrop-blur-md shadow-lg shadow-neon-blue/10 border-b border-light-text/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2 cursor-pointer group">
            <Film className="w-8 h-8 text-neon-blue group-hover:neon-glow transition-all rounded-md" />
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-neon-blue">
              Stellar Movies
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#" className="flex items-center space-x-1 text-light-text hover:text-neon-blue px-3 py-2 rounded-md text-sm font-medium transition-colors group">
                <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>Home</span>
              </a>
              <a href="#" className="flex items-center space-x-1 text-light-text hover:text-neon-blue px-3 py-2 rounded-md text-sm font-medium transition-colors group">
                <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>Watchlist</span>
              </a>
            </div>
          </div>

          <div className="flex items-center">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-neon-blue transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-full leading-5 bg-deep-blue/50 text-light-text placeholder-gray-400 focus:outline-none focus:bg-deep-blue focus:border-neon-blue focus:ring-1 focus:ring-neon-blue sm:text-sm transition-all shadow-inner focus:neon-glow"
                placeholder="Search movies..."
              />
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
