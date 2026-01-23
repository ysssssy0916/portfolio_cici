import React, { useState } from "react";

export default function About({ darkMode }) {
  const [eduOpen, setEduOpen] = useState(false);

  const education = [
    {
      degree: "Biomedical Engineering",
      field: "Bachelor of Applied Science",
      school: "University of Waterloo",
      period: "Expected 2028",
      gpa: "4.0/4.0",

      // Curated for AI/ML + robotics + biomedical relevance (with grades)
      courseGroups: [
        {
          title: "Computing & Algorithms",
          courses: [
            { name: "Digital Computation", grade: "92" },
            { name: "Data Structures and Algorithms", grade: "87" },
          ],
        },
        {
          title: "Signals & Data",
          courses: [
            { name: "Linear Systems and Signals", grade: "91" },
            { name: "Statistics and Experimental Design", grade: "92" },
          ],
        },
        {
          title: "Hardware & Instrumentation",
          courses: [{ name: "Circuits, Instrumentation, and Measurements", grade: "94" }],
        },
        {
          title: "Robotics Foundations",
          courses: [
            { name: "Physics 2: Dynamics", grade: "99" },
            { name: "Mechanics of Deformable Solids", grade: "100" },
          ],
        },
        {
          title: "Biomedical Core",
          courses: [
            { name: "Physiology", grade: "90" },
            { name: "Physiology Lab", grade: "94" },
          ],
        },
      ],

      scholarships: [
        { year: "2024", title: "President's Scholarship of Distinction" },
        { year: "2024", title: "Engineering International Student Scholarship" },
        { year: "2026", title: "First in Class Engineering Scholarship" },
      ],
    },
  ];

  return (
    <section
      id="about"
      className={`min-h-screen flex items-center px-6 py-20 ${
        darkMode ? "bg-zinc-800/50" : "bg-zinc-50"
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <h2
          className={`text-5xl md:text-7xl font-black mb-12 ${
            darkMode ? "text-amber-200" : "text-amber-600"
          }`}
        >
          INTRODUCTION
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* About Me */}
          <div>
            <h3 className="text-2xl font-bold mb-4">About Me</h3>

            <p className={`text-lg mb-6 ${darkMode ? "text-zinc-300" : "text-zinc-700"}`}>
              Hi, I’m{" "}
              <span className={`font-bold ${darkMode ? "text-amber-200" : "text-amber-600"}`}>
                Cici
              </span>
              ! I’m currently doing my undergrad in{" "}
              <span className={`font-bold ${darkMode ? "text-amber-200" : "text-amber-600"}`}>
                Biomedical Engineering {" "}
              </span>
               at the University of Waterloo.
              <br />
              I’m a super energetic person who loves sports, outdoors, and cars, and I’m especially excited about the future of{" "}
              <span className={`font-bold ${darkMode ? "text-amber-200" : "text-amber-600"}`}>
                medicine powered by technology
              </span>
              .
            </p>

            <p className={`text-lg ${darkMode ? "text-zinc-300" : "text-zinc-700"}`}>
              I’m excited to see how the combination of{" "}
              <span className={`font-bold ${darkMode ? "text-amber-200" : "text-amber-600"}`}>
                AI, robotics, and medicine {" "}
              </span>
               can transform healthcare, and I love building projects that turn ideas into real tools that can help people.
            </p>
          </div>


          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Education</h3>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div key={idx}>
                  {/* Clickable card */}
                  <button
                    type="button"
                    onClick={() => setEduOpen((v) => !v)}
                    className={`w-full text-left p-6 rounded-xl transition-all border ${
                      darkMode
                        ? "bg-zinc-900 border-zinc-800 hover:border-amber-200/60"
                        : "bg-white border-zinc-200 hover:border-amber-600/50"
                    }`}
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="text-xl font-bold">{edu.degree}</h4>

                        {/* Yellow accent */}
                        <div className={`${darkMode ? "text-amber-200" : "text-amber-600"} font-semibold`}>
                          {edu.field}
                        </div>

                        <div className={`text-sm mt-3 ${darkMode ? "text-zinc-400" : "text-zinc-600"}`}>
                          <div>{edu.school}</div>

                          <div className="flex justify-between mt-2">
                            <span>{edu.period}</span>
                            <span className={`${darkMode ? "text-amber-200" : "text-amber-600"} font-semibold`}>
                              GPA: {edu.gpa}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div
                        className={`text-sm font-semibold ${
                          darkMode ? "text-amber-200" : "text-amber-600"
                        }`}
                      >
                        {eduOpen ? "Hide details" : "More details"}
                      </div>
                    </div>
                  </button>

                  {/* Expandable content */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      eduOpen ? "max-h-[1100px] mt-4" : "max-h-0"
                    }`}
                  >
                    <div
                      className={`p-6 rounded-xl border ${
                        darkMode
                          ? "bg-zinc-900/60 border-amber-200/20"
                          : "bg-white/70 border-amber-600/20"
                      }`}
                    >
                      <div className="grid md:grid-cols-2 gap-8">
                        {/* Courses */}
                        <div>
                          <div className="text-lg font-bold mb-1">
                            <span className={darkMode ? "text-amber-200" : "text-amber-600"}>
                              Highlighted Courses
                            </span>
                          </div>

                          <div className="space-y-5">
                            {edu.courseGroups.map((group) => (
                              <div key={group.title}>
                                {/* Group title bold + yellow */}
                                <div
                                  className={`text-sm font-bold mb-2 ${
                                    darkMode ? "text-amber-200" : "text-amber-600"
                                  }`}
                                >
                                  {group.title}
                                </div>

                                <ul className={`space-y-2 text-sm ${darkMode ? "text-zinc-300" : "text-zinc-700"}`}>
                                  {group.courses.map((c) => (
                                    <li key={c.name} className="flex justify-between gap-4">
                                      {/* course name not bold */}
                                      <span className="truncate">{c.name}</span>

                                      {/* grade in yellow */}
                                      <span
                                        className={`font-semibold ${
                                          darkMode ? "text-amber-200" : "text-amber-600"
                                        }`}
                                      >
                                        {c.grade}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Scholarships */}
                        <div>
                          <div className="text-lg font-bold mb-3">
                            <span className={darkMode ? "text-amber-200" : "text-amber-600"}>
                              Scholarships & Awards
                            </span>
                          </div>

                          <ul className={`space-y-2 text-sm ${darkMode ? "text-zinc-300" : "text-zinc-700"}`}>
                            {edu.scholarships.map((s, i) => (
                              <li key={`${s.year}-${i}`} className="flex gap-3">
                                <span className={`${darkMode ? "text-zinc-400" : "text-zinc-600"} w-12 shrink-0`}>
                                  {s.year}
                                </span>

                                <span className={`${darkMode ? "text-zinc-100" : "text-zinc-900"} font-semibold`}>
                                  {s.title}
                                </span>
                              </li>
                            ))}
                          </ul>

                        </div>
                      </div>
                    </div>
                  </div>
                  {/* end expandable */}
                </div>
              ))}
            </div>
          </div>
          {/* end education */}
        </div>
      </div>
    </section>
  );
}
