
import React, { useState } from 'react';
import { Sparkles, Terminal, Download, Cpu } from 'lucide-react';
import { generatePortraitVariation } from '../services/geminiService';

const Hero: React.FC = () => {
  const [portrait, setPortrait] = useState('https://picsum.photos/seed/shamim-dev/600/600');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleMagicPortrait = async () => {
    setIsGenerating(true);
    try {
      const newImage = await generatePortraitVariation("in a cyberpunk workspace with floating code snippets");
      if (newImage) setPortrait(newImage);
    } catch (error) {
      console.error("Failed to generate portrait", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 py-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -z-10 animate-pulse delay-700"></div>

      <div className="flex-1 space-y-8 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium">
          <Terminal size={14} />
          <span>Available for Senior Roles</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight">
          Crafting the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Future of Web</span> through AI
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
          I'm <span className="text-white font-semibold">Shamim</span>, a Full-Stack Architect specializing in high-performance interfaces and seamless Generative AI integrations.
        </p>

        <div className="flex flex-wrap gap-4 pt-4">
          <button className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-all flex items-center gap-2">
            View Projects
          </button>
          <button className="px-8 py-4 bg-gray-900 border border-gray-800 text-white font-bold rounded-xl hover:bg-gray-800 transition-all flex items-center gap-2">
            <Download size={18} /> Resume
          </button>
        </div>
      </div>

      <div className="flex-1 mt-12 md:mt-0 flex flex-col items-center justify-center">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden bg-gray-900 border border-gray-800">
            <img 
              src={portrait} 
              alt="Shamim Portfolio" 
              className={`w-full h-full object-cover transition-opacity duration-500 ${isGenerating ? 'opacity-30' : 'opacity-100'}`}
            />
            {isGenerating && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/40">
                <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs font-mono text-blue-400 uppercase tracking-widest">Generating Persona...</p>
              </div>
            )}
          </div>
          
          <button 
            onClick={handleMagicPortrait}
            disabled={isGenerating}
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-6 py-3 bg-gray-950 border border-gray-800 rounded-2xl shadow-2xl hover:border-blue-500/50 hover:bg-gray-900 transition-all group/btn disabled:opacity-50"
          >
            <Sparkles size={18} className="text-blue-400 group-hover/btn:animate-pulse" />
            <span className="text-sm font-semibold">AI Portrait</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
