import React from 'react';

export default function About({ darkMode }) {
  const education = [
    {
      degree: "Bachelor of Applied Science",
      field: "Biomedical Engineering",
      school: "University of Waterloo",
      period: "Expected 2028",
      gpa: "4.0/4.0"
    }
  ];

  return (
    <section id="about" className={`min-h-screen flex items-center px-6 py-20 ${darkMode ? 'bg-zinc-800/50' : 'bg-zinc-50'}`}>
      <div className="max-w-5xl mx-auto">
        <h2 className={`text-5xl md:text-7xl font-black mb-12 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
          INTRODUCTION
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">About Me</h3>
            <p className={`text-lg mb-6 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
              Biomedical Engineering student at the University of Waterloo with a passion for applying AI/ML to robotics and healthcare challenges.
            </p>
            <p className={`text-lg ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
              Currently working on humanoid robotics, computer vision, and biomedical signal processing. Experienced in full-stack development and committed to building impactful technology.
            </p>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-6">Education</h3>
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div key={idx} className={`p-6 rounded-xl ${darkMode ? 'bg-zinc-900' : 'bg-white'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-xl font-bold">{edu.degree}</h4>
                      <div className={darkMode ? 'text-amber-200' : 'text-amber-600'}>
                        {edu.field}
                      </div>
                    </div>
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    <div>{edu.school}</div>
                    <div className="flex justify-between mt-2">
                      <span>{edu.period}</span>
                      <span>GPA: {edu.gpa}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}