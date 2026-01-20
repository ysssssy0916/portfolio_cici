import React, { useState } from 'react';
import { experience } from '../data/portfolioData';
import { ChevronDown } from 'lucide-react';

export default function Experience({ darkMode }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="experience" className="min-h-screen px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className={`text-5xl md:text-7xl font-black mb-12 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
          EXPERIENCE
        </h2>

        <div className="space-y-8">
          {experience.map((exp, idx) => {
            const open = openIdx === idx;
            return (
              <div
                key={idx}
                className={`p-8 rounded-xl border transition-all ${
                  darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-zinc-50 border-zinc-200'
                }`}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
                  <div>
                    <h3 className="text-2xl font-bold">{exp.title}</h3>
                    <div className={`text-xl ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
                      {exp.company}
                    </div>
                  </div>

                  <div className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    <div>{exp.period}</div>
                    <div>{exp.location}</div>

                    <button
                      onClick={() => setOpenIdx(open ? -1 : idx)}
                      className={`mt-4 inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                        darkMode ? 'text-zinc-200 hover:text-white' : 'text-zinc-700 hover:text-zinc-900'
                      }`}
                    >
                      {open ? 'Hide highlights' : 'View highlights'}
                      <ChevronDown className={`transition-transform ${open ? 'rotate-180' : ''}`} size={18} />
                    </button>
                  </div>
                </div>

                <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-96 mt-6' : 'max-h-0 mt-0'}`}>
                  <ul className={`space-y-2 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start">
                        <span className={darkMode ? 'text-amber-200' : 'text-amber-600'}>•</span>
                        <span className="ml-2">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
