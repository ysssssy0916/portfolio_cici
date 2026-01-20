import React, { useMemo, useState, useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects({ darkMode }) {
  const [activeTech, setActiveTech] = useState('All');
  const [selected, setSelected] = useState(null);

  const allTech = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    if (activeTech === 'All') return projects;
    return projects.filter((p) => p.tech.includes(activeTech));
  }, [activeTech]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="projects" className="min-h-screen px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className={`text-5xl md:text-7xl font-black mb-8 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
          PROJECT PORTFOLIO
        </h2>

        {/* filter chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          {allTech.map((t) => {
            const active = t === activeTech;
            return (
              <button
                key={t}
                onClick={() => setActiveTech(t)}
                className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all
                ${active ? 'scale-[1.02]' : 'opacity-80 hover:opacity-100'}
                ${
                  active
                    ? darkMode
                      ? 'bg-amber-200 text-zinc-900'
                      : 'bg-amber-600 text-white'
                    : darkMode
                    ? 'bg-zinc-800 text-zinc-200'
                    : 'bg-zinc-100 text-zinc-800'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {filtered.map((project, idx) => (
            <button
              key={idx}
              onClick={() => setSelected(project)}
              className={`text-left p-8 rounded-xl transition-all duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2
                ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 focus:ring-amber-200' : 'bg-zinc-50 hover:bg-zinc-100 focus:ring-amber-600'}`}
            >
              <div className="text-6xl mb-4">{project.image}</div>
              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
              <p className={`mb-4 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                {project.description}
              </p>

              <div className={`text-sm font-semibold mb-4 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
                {project.metrics}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1 rounded-full text-sm ${
                      darkMode ? 'bg-zinc-900 text-zinc-300' : 'bg-white text-zinc-700'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${
                darkMode ? 'text-amber-200' : 'text-amber-600'
              }`}
              >
                <span>Click to view details</span>
                <ExternalLink size={16} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center px-6"
          role="dialog"
          aria-modal="true"
          onMouseDown={(e) => {
            // click outside to close
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className={`absolute inset-0 ${darkMode ? 'bg-black/70' : 'bg-zinc-900/30'}`} />
          <div
            className={`relative w-full max-w-2xl rounded-2xl p-8 shadow-xl border
            ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}
          >
            <div className="flex justify-between items-start gap-6">
              <div>
                <div className="text-5xl mb-2">{selected.image}</div>
                <h3 className="text-3xl font-black">{selected.title}</h3>
                <div className={`mt-2 text-sm font-semibold ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
                  {selected.metrics}
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className={`p-2 rounded-full ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-zinc-100 hover:bg-zinc-200'}`}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <p className={`mt-6 text-lg ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
              {selected.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {selected.tech.map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setActiveTech(t);
                    setSelected(null);
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all
                    ${darkMode ? 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700' : 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200'}`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setSelected(null)}
                className={`px-6 py-3 rounded-xl font-semibold ${
                  darkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-zinc-100 hover:bg-zinc-200'
                }`}
              >
                Close
              </button>

              <a
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-6 py-3 rounded-xl font-semibold inline-flex items-center justify-center gap-2
                  ${darkMode ? 'bg-amber-200 text-zinc-900 hover:bg-amber-100' : 'bg-amber-600 text-white hover:bg-amber-700'}`}
              >
                Open link <ExternalLink size={18} />
              </a>
            </div>

            <div className={`mt-4 text-xs ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>
              Tip: press <span className="font-semibold">Esc</span> to close.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
