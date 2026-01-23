import React from "react";
import { skills } from "../data/portfolioData";

export default function Skills({ darkMode }) {
  // Curated “featured” skills to create hierarchy (edit anytime)
  const featured = {
    Languages: ["Python", "JavaScript/TypeScript", "C++", "MATLAB"],
    "ML/AI": ["PyTorch", "OpenAI APIs", "Whisper", "YOLOv5"],
    Robotics: ["ROS2", "Isaac Sim", "Arduino"],
    Development: ["React", "Node.js", "Django", "Flutter", "Git"],
  };

  const titleAccent = darkMode ? "text-amber-200" : "text-amber-600";
  const dotAccent = darkMode ? "bg-amber-200" : "bg-amber-600";

  return (
    <section
      id="skills"
      className={`min-h-screen px-6 py-20 ${darkMode ? "bg-zinc-800/50" : "bg-zinc-50"}`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className={`text-5xl md:text-7xl font-black mb-4 ${titleAccent}`}>SKILLS</h2>

        {/* Subtitle for personality + context */}
        <p className={`text-lg mb-12 ${darkMode ? "text-zinc-400" : "text-zinc-600"}`}>
          A mix of tools I use to build intelligent systems — from robotics to full-stack development.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, items], idx) => {
            const featuredSet = new Set(featured[category] || []);
            const featuredItems = items.filter((s) => featuredSet.has(s));
            const otherItems = items.filter((s) => !featuredSet.has(s));

            return (
              <div
                key={idx}
                className={`p-8 rounded-2xl border shadow-sm transition-all ${
                  darkMode
                    ? "bg-zinc-900 border-zinc-800 hover:border-amber-200/30"
                    : "bg-white border-zinc-200 hover:border-amber-600/30"
                }`}
              >
                {/* Card header with yellow accent dot */}
                <div className="flex items-center gap-3 mb-3">
                  <div className={`h-2.5 w-2.5 rounded-full ${dotAccent}`} />
                  <h3 className="text-2xl font-bold">{category}</h3>
                </div>

                {/* Small description to reduce “emptiness” */}
                <p className={`text-sm mb-6 ${darkMode ? "text-zinc-400" : "text-zinc-600"}`}>
                  {category === "Languages" && "Core programming languages I’m most comfortable shipping with."}
                  {category === "ML/AI" && "Modeling, computer vision, and AI tooling used in projects and research."}
                  {category === "Robotics" && "Simulation, control, and hardware integration tools."}
                  {category === "Development" && "Full-stack frameworks, cloud tools, and dev workflow."}
                </p>

                {/* Featured skills (highlighted) */}
                {featuredItems.length > 0 && (
                  <div className="flex flex-wrap gap-3 mb-4">
                    {featuredItems.map((skill, i) => (
                      <span
                        key={`f-${i}`}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                          darkMode
                            ? "bg-amber-200/10 text-amber-200 border-amber-200/30 hover:border-amber-200/60"
                            : "bg-amber-600/10 text-amber-700 border-amber-600/30 hover:border-amber-600/60"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {/* Other skills (neutral) */}
                <div className="flex flex-wrap gap-3">
                  {otherItems.map((skill, i) => (
                    <span
                      key={`o-${i}`}
                      className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                        darkMode
                          ? "bg-zinc-800/50 text-zinc-300 border-zinc-700 hover:border-amber-200/40 hover:text-amber-200"
                          : "bg-zinc-100 text-zinc-700 border-zinc-200 hover:border-amber-600/40 hover:text-amber-700"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
