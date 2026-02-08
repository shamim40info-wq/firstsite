
import React from 'react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import AIChat from './components/AIChat';
import LiveAvatar from './components/LiveAvatar';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-gray-950/80 backdrop-blur-md border-b border-gray-900 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-bold font-heading tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-sm">S</div>
            SHAMIM
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Experience</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 text-gray-400 hover:text-white transition-colors"><Github size={20} /></a>
            <a href="#" className="p-2 text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        
        {/* Experience Visualization */}
        <Skills />
        
        <Projects />

        <section id="contact" className="py-24 px-6 md:px-20 bg-gray-950/30">
          <div className="max-w-7xl mx-auto">
             <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl font-bold font-heading">Interactive Interface</h2>
              <p className="text-gray-400 max-w-xl mx-auto">Skip the email. Talk to my AI-powered digital twin right now.</p>
            </div>
            <LiveAvatar />
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 md:px-20 border-t border-gray-900 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-4 text-center md:text-left">
            <div className="text-2xl font-bold font-heading">SHAMIM</div>
            <p className="text-gray-500 text-sm">Senior Full Stack Architect. Built with Gemini 3 Flash & 2.5 Flash Native.</p>
          </div>
          
          <div className="flex gap-4">
            <FooterIcon icon={<Twitter size={20} />} />
            <FooterIcon icon={<Mail size={20} />} />
            <FooterIcon icon={<Github size={20} />} />
          </div>
          
          <div className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Shamim Portfolio. All rights reserved.
          </div>
        </div>
      </footer>

      <AIChat />
    </div>
  );
};

const FooterIcon: React.FC<{ icon: React.ReactNode }> = ({ icon }) => (
  <a href="#" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-blue-500 hover:border-blue-500/50 transition-all">
    {icon}
  </a>
);

export default App;
