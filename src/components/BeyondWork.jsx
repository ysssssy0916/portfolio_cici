import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { beyondWork } from "../data/portfolioData";

export default function BeyondWork({ darkMode }) {
  const [open, setOpen] = useState(null);
  const toggle = (key) => setOpen(open === key ? null : key);

  const titleClass = darkMode ? "text-amber-200" : "text-amber-600";
  const bodyClass = darkMode ? "text-zinc-200" : "text-zinc-700";
  const mutedClass = darkMode ? "text-zinc-400" : "text-zinc-600";
  const cardClass = darkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200";
  const innerBorder = darkMode ? "border-zinc-700" : "border-zinc-200";

  return (
    <section id="beyond" className="min-h-screen px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className={`text-5xl md:text-7xl font-black mb-4 ${titleClass}`}>BEYOND WORK</h2>
        <p className={`text-lg mb-12 ${mutedClass}`}>A few things I enjoy outside of engineering.</p>

        {/* ✅ Make all three sections the same style (stacked cards) */}
        <div className="space-y-6">
          {/* Off-roading */}
          <div className={`p-6 rounded-2xl border ${cardClass}`}>
            <button onClick={() => toggle("jeep")} className="w-full flex justify-between items-center text-left">
              <h3 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-zinc-900"}`}>
                Off-roading 
              </h3>
              <ChevronDown className={`transition-transform ${open === "jeep" ? "rotate-180" : ""}`} />
            </button>

            {/* Always visible description */}
            <p className={`mt-3 ${bodyClass}`}>
              Hands-on vehicle modifications including suspension lift kits and custom wiring for lighting and
              accessories. Built a full <span className="font-semibold">SolidWorks 3D model</span> of my Jeep to
              better understand component layout, mechanical constraints, and system integration.
            </p>

            {/* Collapsible photos */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                open === "jeep" ? "max-h-[900px] mt-6" : "max-h-0 mt-0"
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {beyondWork.photos.map((p, i) => (
                  <div key={i} className={`rounded-xl overflow-hidden border ${innerBorder}`}>
                    <img src={p.src} alt={p.alt} className="w-full h-56 object-cover" />
                    <div className={`px-3 py-2 text-sm ${darkMode ? "text-zinc-300" : "text-zinc-700"}`}>
                      {p.tag}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Solo Exploration */}
          <div className={`p-6 rounded-2xl border ${cardClass}`}>
            <button onClick={() => toggle("travel")} className="w-full flex justify-between items-center text-left">
              <h3 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-zinc-900"}`}>
                Solo Exploration & Travel
              </h3>
              <ChevronDown className={`transition-transform ${open === "travel" ? "rotate-180" : ""}`} />
            </button>

            <p className={`mt-3 ${bodyClass}`}>
              Solo trip across Hong Kong, Mexico, Montreal, and Ottawa... planning & observation. 
            </p>

            {/* ✅ One-row photos (horizontal scroll) */}
            <div
            className={`overflow-hidden transition-all duration-300 ${
                open === "travel" ? "max-h-[420px] mt-6" : "max-h-0 mt-0"
            }`}
            >
            <div className="flex gap-3 overflow-x-auto">
                {beyondWork.travel.map((p, i) => (
                <div
                    key={i}
                    className={`flex-shrink-0 rounded-xl overflow-hidden border ${innerBorder}`}
                    style={{ width: 260 }}
                >
                    <img
                    src={p.src}
                    alt=""
                    className="w-full h-58 object-cover"
                    />
                </div>
                ))}
            </div>
            </div>
            
          </div>

          {/* Music */}
          <div className={`p-6 rounded-2xl border ${cardClass}`}>
            <button onClick={() => toggle("music")} className="w-full flex justify-between items-center text-left">
              <h3 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-zinc-900"}`}>
                Music (Instrument)
              </h3>
              <ChevronDown className={`transition-transform ${open === "music" ? "rotate-180" : ""}`} />
            </button>

            <p className={`mt-3 ${bodyClass}`}>
              Regular chamber music rehearsals with experience performing in ensemble settings, as well as solo
              performances. (Level 10)
            </p>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                open === "music" ? "max-h-[800px] mt-6" : "max-h-0 mt-0"
              }`}
            >
              <div className={`aspect-video rounded-xl overflow-hidden border ${innerBorder}`}>
                <iframe
                  src={beyondWork.music.src}
                  title="Music performance"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
