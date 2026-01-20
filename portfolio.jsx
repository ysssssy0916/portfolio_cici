import React, { useState, useEffect } from 'react';
import { Moon, Sun, Github, Linkedin, Mail, ExternalLink, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'experience', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const projects = [
    {
      title: "Voice-Controlled Unitree H1 Humanoid Robot",
      description: "Multi-modal AI system integrating speech recognition and computer vision for real-time humanoid robot control",
      tech: ["ROS2", "Python", "YOLOv5", "Whisper", "Isaac Sim"],
      metrics: "Real-time voice control with full-body actuation",
      image: "🤖",
      link: "#"
    },
    {
      title: "YOLOv5 Fine-Tuning for Adaptive Vision",
      description: "Deep learning model achieving robust performance across varying lighting conditions through strategic data augmentation",
      tech: ["PyTorch", "YOLOv5", "Python", "Multi-GPU"],
      metrics: "85.8% accuracy (95.2% on digits)",
      image: "👁️",
      link: "#"
    },
    {
      title: "EMG-Controlled Mechanical Gripper",
      description: "Biomedical signal processing system for prosthetic control using forearm muscle signals",
      tech: ["Fusion 360", "Arduino", "C++", "Circuit Design"],
      metrics: "Real-time EMG detection and actuation",
      image: "🦾",
      link: "#"
    },
    {
      title: "3D Medical Imaging Segmentation",
      description: "CT scan processing pipeline for cardiovascular structure labeling and analysis",
      tech: ["3D Slicer", "Python", "Medical Imaging"],
      metrics: "Enhanced dataset usability for clinical applications",
      image: "🫀",
      link: "#"
    }
  ];

  const skills = {
    "Languages": ["Python", "C++", "JavaScript/TypeScript", "MATLAB", "Java", "C#"],
    "ML/AI": ["PyTorch", "YOLOv5", "Nengo", "Whisper", "OpenAI APIs", "TensorFlow"],
    "Robotics": ["ROS2", "Isaac Sim", "Arduino", "Multi-GPU Infrastructure"],
    "Development": ["React", "Node.js", "Angular", "Django", "Flutter", "Git", "AWS", "GCP"]
  };

  const experience = [
    {
      title: "Robotics Research Assistant",
      company: "UWaterloo CNRG",
      period: "Sep 2024 - Present",
      location: "Waterloo, ON",
      highlights: [
        "Built ROS2 control system for Unitree H1 humanoid robot",
        "Fine-tuned YOLOv5 achieving 85.8% accuracy",
        "Developed ASR pipeline with Whisper/Wav2Vec"
      ]
    },
    {
      title: "Software Developer Co-op",
      company: "Remsoft",
      period: "Jan 2025 - Apr 2025",
      location: "Ottawa, ON",
      highlights: [
        "Enhanced web platform using TypeScript, Angular, Node.js",
        "Built cross-platform mobile app with Flutter",
        "Implemented geospatial data processing features"
      ]
    },
    {
      title: "Quality Assurance Co-op",
      company: "OnCall Health",
      period: "May 2024 - Aug 2024",
      location: "Toronto, ON",
      highlights: [
        "Conducted UI/UX testing across web, iOS, Android",
        "Identified 20+ issues using AWS and DataDog",
        "Participated in Agile Scrum ceremonies"
      ]
    }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}`}>
      {/* Navigation Bar */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-md ${darkMode ? 'bg-zinc-900/80' : 'bg-white/80'} border-b ${darkMode ? 'border-zinc-800' : 'border-zinc-200'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold">
            <span className={darkMode ? 'text-amber-200' : 'text-amber-600'}>SY</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {['Home', 'About', 'Projects', 'Skills', 'Experience', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm font-medium transition-colors ${
                  activeSection === item.toLowerCase()
                    ? darkMode ? 'text-amber-200' : 'text-amber-600'
                    : darkMode ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-zinc-100 hover:bg-zinc-200'}`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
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

      {/* About Section */}
      <section id="about" className={`min-h-screen flex items-center px-6 py-20 ${darkMode ? 'bg-zinc-800/50' : 'bg-zinc-50'}`}>
        <div className="max-w-5xl mx-auto">
          <h2 className={`text-5xl md:text-7xl font-black mb-12 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
            INTRODUCTION
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">About Me</h3>
              <p className={`text-lg mb-6 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                I'm a Biomedical Engineering student at the University of Waterloo with a passion for building intelligent systems that bridge technology and healthcare.
              </p>
              <p className={`text-lg mb-6 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                Currently working on humanoid robotics, computer vision, and neural network modeling at UWaterloo's Computational Neuroscience Research Group.
              </p>
              <div className={`p-6 rounded-lg ${darkMode ? 'bg-zinc-900' : 'bg-white'}`}>
                <div className="text-sm font-semibold mb-2">GPA</div>
                <div className="text-3xl font-bold">95.18/100</div>
                <div className={`text-sm mt-2 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>First in Class Engineering Scholarship</div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-4">What I Do</h3>
              <div className="space-y-4">
                {[
                  { icon: "🤖", title: "Robotics", desc: "ROS2, humanoid control systems, real-time actuation" },
                  { icon: "🧠", title: "AI/ML", desc: "Deep learning, computer vision, neural networks" },
                  { icon: "🏥", title: "Healthcare Tech", desc: "Medical imaging, biomedical signal processing" },
                  { icon: "💻", title: "Full-Stack Dev", desc: "React, Node.js, Python, cloud infrastructure" }
                ].map((item, idx) => (
                  <div key={idx} className={`p-4 rounded-lg ${darkMode ? 'bg-zinc-900' : 'bg-white'}`}>
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{item.icon}</span>
                      <div>
                        <div className="font-semibold">{item.title}</div>
                        <div className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{item.desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-5xl md:text-7xl font-black mb-12 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
            PROJECT PORTFOLIO
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-xl transition-all duration-300 hover:scale-105 ${
                  darkMode ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-zinc-50 hover:bg-zinc-100'
                }`}
              >
                <div className="text-6xl mb-4">{project.image}</div>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className={`mb-4 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {project.description}
                </p>
                
                <div className={`text-sm font-semibold mb-4 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
                  {project.metrics}
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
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
                
                <a
                  href={project.link}
                  className={`inline-flex items-center space-x-2 text-sm font-semibold ${
                    darkMode ? 'text-amber-200 hover:text-amber-100' : 'text-amber-600 hover:text-amber-700'
                  }`}
                >
                  <span>View Project</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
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

      {/* Experience Section */}
      <section id="experience" className="min-h-screen px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-5xl md:text-7xl font-black mb-12 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
            EXPERIENCE
          </h2>
          
          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-xl ${darkMode ? 'bg-zinc-800' : 'bg-zinc-50'}`}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{exp.title}</h3>
                    <div className={`text-xl ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
                      {exp.company}
                    </div>
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                    <div>{exp.period}</div>
                    <div>{exp.location}</div>
                  </div>
                </div>
                
                <ul className={`space-y-2 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start">
                      <span className={darkMode ? 'text-amber-200' : 'text-amber-600'}>•</span>
                      <span className="ml-2">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`min-h-screen flex items-center px-6 py-20 ${darkMode ? 'bg-zinc-800/50' : 'bg-zinc-50'}`}>
        <div className="max-w-5xl mx-auto text-center">
          <h2 className={`text-5xl md:text-7xl font-black mb-8 ${darkMode ? 'text-amber-200' : 'text-amber-600'}`}>
            GET IN TOUCH
          </h2>
          
          <p className={`text-xl mb-12 ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
            Interested in collaboration? Let's connect!
          </p>
          
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 mb-12">
            <a
              href="mailto:s56yu@uwaterloo.ca"
              className={`px-8 py-4 rounded-full text-lg font-semibold transition-all ${
                darkMode 
                  ? 'bg-amber-200 text-zinc-900 hover:bg-amber-100' 
                  : 'bg-amber-600 text-white hover:bg-amber-700'
              }`}
            >
              Email Me
            </a>
            
            <a
              href="https://linkedin.com/in/siyang-yu04"
              target="_blank"
              rel="noopener noreferrer"
              className={`px-8 py-4 rounded-full text-lg font-semibold border-2 transition-all ${
                darkMode 
                  ? 'border-amber-200 text-amber-200 hover:bg-amber-200 hover:text-zinc-900' 
                  : 'border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white'
              }`}
            >
              LinkedIn
            </a>
          </div>

          <div className={`text-sm ${darkMode ? 'text-zinc-500' : 'text-zinc-600'}`}>
            647-685-9490 • s56yu@uwaterloo.ca
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 text-center border-t ${darkMode ? 'border-zinc-800 text-zinc-500' : 'border-zinc-200 text-zinc-600'}`}>
        <div className="text-sm">
          © 2026 Siyang Yu • Built with React
        </div>
      </footer>
    </div>
  );
}

// Add this CSS to your project for animations
const styles = `
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .animate-fade-in {
    animation: fade-in 1s ease-out;
  }
`;
