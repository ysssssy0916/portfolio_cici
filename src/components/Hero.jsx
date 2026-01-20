import React from 'react';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

export default function Hero({ darkMode, scrollToSection }) {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-5xl text-center">
        <div className="mb-8 animate-fade-in">
          <h1 className={`text-7xl md:text-9xl font-black mb-4 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
            PORTFOLIO
          </h1>
          <div className={`text-2xl md:text-3xl font-light ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Siyang Yu
          </div>
        </div>
        
        <p className={`text-xl md:text-2xl mb-8 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
          Biomedical Engineering • AI/ML • Robotics
        </p>
        
        <p className={`text-lg mb-12 max-w-2xl mx-auto ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
          Building intelligent systems at the intersection of healthcare, robotics, and artificial intelligence
        </p>

        <div className="flex justify-center space-x-6 mb-12">
          <a href="https://github.com/siyang-yu" target="_blank" rel="noopener noreferrer" 
             className={`p-3 rounded-full ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-zinc-100 hover:bg-zinc-200'} transition-colors`}>
            <Github size={24} />
          </a>
          <a href="https://linkedin.com/in/siyang-yu04" target="_blank" rel="noopener noreferrer"
             className={`p-3 rounded-full ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-zinc-100 hover:bg-zinc-200'} transition-colors`}>
            <Linkedin size={24} />
          </a>
          <a href="mailto:s56yu@uwaterloo.ca"
             className={`p-3 rounded-full ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-zinc-100 hover:bg-zinc-200'} transition-colors`}>
            <Mail size={24} />
          </a>
        </div>

        <button 
          onClick={() => scrollToSection('about')}
          className="animate-bounce"
        >
          <ChevronDown size={32} className={darkMode ? 'text-amber-200' : 'text-amber-600'} />
        </button>
      </div>
    </section>
  );
}