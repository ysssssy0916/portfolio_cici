import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects({ darkMode }) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const hasDeepDive = (p) =>
    p?.overview || p?.systemBreakdown || p?.diagram || p?.video || (p?.improvements?.length ?? 0) > 0;

  return (
    <section id="projects" className="min-h-screen px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className={`text-5xl md:text-7xl font-black mb-12 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
          PROJECTS
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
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

              <div
                className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${
                  darkMode ? 'text-amber-200' : 'text-amber-600'
                }`}
              >
                <span>{hasDeepDive(project) ? 'Click to view deep dive' : 'Click to view details'}</span>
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
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className={`absolute inset-0 ${darkMode ? 'bg-black/70' : 'bg-zinc-900/30'}`} />

          <div
            className={`relative w-full max-w-3xl rounded-2xl p-8 shadow-xl border max-h-[85vh] overflow-y-auto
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

            {/* 1) Concise overview */}
            {selected.overview && (
              <div className="mt-8">
                <h4 className="text-xl font-bold mb-3">Overview</h4>
                <div className={`space-y-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {selected.overview.problem && (
                    <p><span className="font-semibold">Problem:</span> {selected.overview.problem}</p>
                  )}
                  {selected.overview.approach && (
                    <p><span className="font-semibold">Approach:</span> {selected.overview.approach}</p>
                  )}
                  {selected.overview.outcome && (
                    <p><span className="font-semibold">Outcome:</span> {selected.overview.outcome}</p>
                  )}
                </div>
              </div>
            )}

            {/* 2) System breakdown */}
            {selected.systemBreakdown && (
              <div className="mt-10">
                <h4 className="text-xl font-bold mb-4">System Breakdown</h4>

                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { key: 'mechanical', title: 'Mechanical' },
                    { key: 'electrical', title: 'Electrical' },
                    { key: 'firmware', title: 'Firmware' },
                  ].map(({ key, title }) => (
                    <div
                      key={key}
                      className={`rounded-xl p-4 border ${
                        darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-zinc-50 border-zinc-200'
                      }`}
                    >
                      <div className={`font-bold mb-2 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
                        {title}
                      </div>
                      <ul className={`text-sm space-y-2 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                        {(selected.systemBreakdown[key] || []).map((item, i) => (
                          <li key={i} className="flex gap-2">
                            <span className={darkMode ? 'text-amber-200' : 'text-amber-600'}>•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {/* Highlights (replaces System Breakdown) */}
              {selected.highlights?.length > 0 && (
                <div className="mt-10">
                  <h4 className="text-xl font-bold mb-4">Highlights</h4>

                  <div
                    className={`rounded-2xl p-6 border ${
                      darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-zinc-50 border-zinc-200'
                    }`}
                  >
                    <ul className={`space-y-3 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                      {selected.highlights.map((item, i) => (
                        <li key={i} className="flex gap-3 items-start">
                          <span className={`${darkMode ? 'text-amber-200' : 'text-amber-600'} mt-1`}>•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

            {/* 2.5) Example output gallery */}
            {selected.gallery?.images?.length > 0 && (
              <div className="mt-10">
                <h4 className="text-xl font-bold mb-4">
                  {selected.gallery.title || "Example Outputs"}
                </h4>

                <div className="grid md:grid-cols-2 gap-4">
                  {selected.gallery.images.map((img, i) => (
                    <div
                      key={i}
                      className={`rounded-xl border overflow-hidden ${
                        darkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.caption || `Example output ${i + 1}`}
                        className="w-full h-82 object-cover"
                      />

                      {img.caption && (
                        <div className={`p-3 text-sm text-center ${
                          darkMode ? "text-zinc-300" : "text-zinc-700"
                        }`}>
                          {img.caption}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}


            {/* 3) Design diagram */}
            {selected.diagram?.src && (
              <div className="mt-10">
                <h4 className="text-xl font-bold mb-4">Design Diagram</h4>
                <img
                  src={selected.diagram.src}
                  alt={selected.diagram.caption || 'Project diagram'}
                  className={`w-full rounded-xl border ${darkMode ? 'border-zinc-700' : 'border-zinc-200'}`}
                />
                {selected.diagram.caption && (
                  <p className={`mt-3 text-sm text-center ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {selected.diagram.caption}
                  </p>
                )}
              </div>
            )}

            {/* 4) Demo video */}
            {selected.video?.src && (
              <div className="mt-10">
                <h4 className="text-xl font-bold mb-4">Demo Video</h4>

                {selected.video.type === 'youtube' || selected.video.type === 'drive' ? (
                  <div className={`aspect-video rounded-xl overflow-hidden border ${darkMode ? 'border-zinc-700' : 'border-zinc-200'}`}>
                    <iframe
                      src={selected.video.src}
                      title={`${selected.title} demo`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                ) : (
                  <video controls className={`w-full rounded-xl border ${darkMode ? 'border-zinc-700' : 'border-zinc-200'}`}>
                    <source src={selected.video.src} type="video/mp4" />
                  </video>
                )}


                {selected.video.caption && (
                  <p className={`mt-3 text-sm text-center ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    {selected.video.caption}
                  </p>
                )}
              </div>
            )}
            {/* Confusion matrix (image only) */}
              {selected.confusionMatrix?.src && (
                <div className="mt-10">
                  <h4 className="text-xl font-bold mb-4">Confusion Matrix</h4>
                  <img
                    src={selected.confusionMatrix.src}
                    alt="Confusion matrix"
                    className={`w-full rounded-xl border ${darkMode ? 'border-zinc-700' : 'border-zinc-200'}`}
                  />
                </div>
              )}

            {/* 5) Next iteration / improvements */}
            {(selected.improvements?.length ?? 0) > 0 && (
              <div className="mt-10">
                <h4 className="text-xl font-bold mb-4">Next Iteration</h4>
                <div className={`rounded-xl p-5 border ${darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-zinc-50 border-zinc-200'}`}>
                  <ul className={`space-y-2 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    {selected.improvements.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className={darkMode ? 'text-amber-200' : 'text-amber-600'}>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* tech chips (click to filter later if you want) */}
            <div className="mt-10">
              <h4 className="text-xl font-bold mb-3">Tech</h4>
              <div className="flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className={`px-3 py-1.5 rounded-full text-sm font-semibold ${
                      darkMode ? 'bg-zinc-800 text-zinc-200' : 'bg-zinc-100 text-zinc-800'
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              {/* Close = always */}
              <button
                onClick={() => setSelected(null)}
                className={`px-6 py-3 rounded-xl font-semibold ${
                  darkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-zinc-100 hover:bg-zinc-200'
                }`}
              >
                Close
              </button>

              {/* Open link = only for projects that have selected.link */}
              {selected.link && (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-6 py-3 rounded-xl font-semibold inline-flex items-center justify-center gap-2
                    ${darkMode ? 'bg-amber-200 text-zinc-900 hover:bg-amber-100' : 'bg-amber-600 text-white hover:bg-amber-700'}`}
                >
                  Open link <ExternalLink size={18} />
                </a>
              )}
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
