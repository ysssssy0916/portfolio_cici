import React from 'react';
import { skills } from '../data/portfolioData';

export default function Skills({ darkMode }) {
  return (
    <section id="skills" className={`min-h-screen px-6 py-20 ${darkMode ? 'bg-zinc-800/50' : 'bg-zinc-50'}`}>
      <div className="max-w-6xl mx-auto">
        <h2 className={`text-5xl md:text-7xl font-black mb-12 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
          SKILLS
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, items], idx) => (
            <div key={idx} className={`p-8 rounded-xl ${darkMode ? 'bg-zinc-900' : 'bg-white'}`}>
              <h3 className="text-2xl font-bold mb-6">{category}</h3>
              <div className="flex flex-wrap gap-3">
                {items.map((skill, i) => (
                  <span
                    key={i}
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${
                      darkMode ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-700'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}