import React, { useEffect, useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';

export default function Navigation({ darkMode, setDarkMode, activeSection, scrollToSection, scrollProgress = 0 }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // ✅ Map labels -> section ids (fixes "Beyond Work")
  const items = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'Skills', id: 'skills' },
    { label: 'Beyond Work', id: 'beyond' },
    { label: 'Contact', id: 'contact' },
  ];

  const NavButton = ({ item, onClick }) => {
    const isActive = activeSection === item.id;

    return (
      <button
        onClick={onClick}
        className={`relative text-sm font-medium transition-colors px-1 py-1 ${
          isActive
            ? darkMode
              ? 'text-amber-200'
              : 'text-amber-600'
            : darkMode
            ? 'text-zinc-400 hover:text-white'
            : 'text-zinc-600 hover:text-zinc-900'
        }`}
      >
        {item.label}
        <span
          className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 ${
            isActive ? 'w-full' : 'w-0'
          } ${darkMode ? 'bg-amber-200' : 'bg-amber-600'}`}
        />
      </button>
    );
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 backdrop-blur-md ${
        darkMode ? 'bg-zinc-900/80' : 'bg-white/80'
      } border-b ${darkMode ? 'border-zinc-800' : 'border-zinc-200'}`}
    >
      {/* progress bar */}
      <div className={`h-0.5 ${darkMode ? 'bg-zinc-800' : 'bg-zinc-200'}`}>
        <div
          className={`h-full ${darkMode ? 'bg-amber-200' : 'bg-amber-600'}`}
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <button onClick={() => scrollToSection('home')} className="text-2xl font-bold" aria-label="Go to Home">
          <span className={darkMode ? 'text-amber-200' : 'text-amber-600'}>SY</span>
        </button>

        {/* desktop */}
        <div className="hidden md:flex space-x-8">
          {items.map((item) => (
            <NavButton key={item.id} item={item} onClick={() => scrollToSection(item.id)} />
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* mobile menu toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className={`md:hidden p-2 rounded-full ${
              darkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-zinc-100 hover:bg-zinc-200'
            }`}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full ${
              darkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-zinc-100 hover:bg-zinc-200'
            }`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>

      {/* mobile dropdown */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-96' : 'max-h-0'}`}>
        <div className={`px-6 pb-4 flex flex-col gap-3 ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                scrollToSection(item.id);
                setOpen(false);
              }}
              className={`text-left text-base py-2 ${
                activeSection === item.id
                  ? darkMode
                    ? 'text-amber-200'
                    : 'text-amber-600'
                  : darkMode
                  ? 'text-zinc-300'
                  : 'text-zinc-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
