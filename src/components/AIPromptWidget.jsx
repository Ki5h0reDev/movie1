import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Loader } from 'lucide-react';

const AIPromptWidget = ({ onSearch }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    // Simulate AI delay for demo if using dummy data
    await new Promise(r => setTimeout(r, 1500));
    
    if (onSearch) {
      await onSearch(prompt);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-dark-navy to-deep-blue relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center"
      >
        <div className="inline-flex items-center justify-center space-x-2 bg-neon-blue/10 border border-neon-blue/30 text-neon-blue px-4 py-1.5 rounded-full mb-6 text-sm font-semibold shadow-inner">
          <Sparkles className="w-4 h-4" />
          <span>AI-Powered Recommendations</span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Find the perfect movie for your mood.
        </h2>
        
        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
          Describe what you want to watch. "A sci-fi movie about time travel that makes me think" or "A feel-good romantic comedy set in Paris." We'll find it.
        </p>

        <form onSubmit={handleSubmit} className="relative max-w-3xl mx-auto group">
          <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-dark-navy border border-gray-700 rounded-2xl p-2 focus-within:border-neon-blue transition-colors">
            <div className="pl-4 pr-2 text-neon-blue">
              <Sparkles className="w-6 h-6" />
            </div>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. An inspiring sports drama based on a true story..."
              className="w-full py-4 px-2 bg-transparent text-white text-lg placeholder-gray-500 focus:outline-none"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !prompt.trim()}
              className="bg-neon-blue hover:bg-blue-500 text-white p-4 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed group-hover:neon-glow flex items-center justify-center min-w-[60px]"
            >
              {isLoading ? (
                <Loader className="w-6 h-6 animate-spin" />
              ) : (
                <ArrowRight className="w-6 h-6" />
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AIPromptWidget;
