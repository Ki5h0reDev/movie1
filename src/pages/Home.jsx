import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroCarousel from '../components/HeroCarousel';
import AIPromptWidget from '../components/AIPromptWidget';
import MovieCard from '../components/MovieCard';
import { dummyMovies } from '../data';
import { motion } from 'framer-motion';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [aiSuggestions, setAiSuggestions] = useState(null);

  useEffect(() => {
    // In a real app, you would fetch from TMDB here.
    // For now, we simulate fetching data.
    setTimeout(() => {
      setMovies(dummyMovies);
    }, 500);
  }, []);

  const handleAISearch = async (prompt) => {
    // Simulate AI response modifying the list
    console.log("Searching AI for:", prompt);
    // In a fully integrated app, this would call openai.js -> TMDB
    setAiSuggestions({
      reasoning: "Based on your mood, these visual spectacles explore human ambition and survival.",
      movies: dummyMovies.slice(0, 3) 
    });
  };

  return (
    <div className="bg-dark-navy min-h-screen text-white">
      <Navbar />
      
      <main>
        <HeroCarousel movies={movies} />
        
        <div className="relative -mt-20 z-20">
          <AIPromptWidget onSearch={handleAISearch} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          
          {aiSuggestions && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold mb-4 flex items-center space-x-3">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-purple-500">
                  AI Matches
                </span>
              </h2>
              <p className="text-gray-400 mb-8 max-w-3xl glass px-6 py-4 rounded-xl border-neon-blue/20 flex gap-3">
                <span className="text-xl">🤖</span>
                {aiSuggestions.reasoning}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {aiSuggestions.movies.map(movie => (
                  <MovieCard key={`ai-${movie.id}`} movie={movie} />
                ))}
              </div>
            </motion.div>
          )}

          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Trending Now</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
