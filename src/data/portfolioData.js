export const projects = [

    {
    title: "YOLOv5 Fine-Tuning for Adaptive Vision",
    description:
      "Real-time object detection for an embodied robot in Isaac Sim, including task-specific digits/symbols for arcade navigation.",
    tech: ["PyTorch", "YOLOv5s", "Isaac Sim", "COCO", "Data Augmentation"],
    metrics: "mAP@0.5: 0.66 • Precision: 0.71 • Recall: 0.63 (best @ epoch 98)",
    image: "👁️",

    overview: {
      problem:
        "Enable reliable object identification and localization from the robot’s onboard camera as the perception front-end for downstream SLAM and decision-making.",
      approach:
        "Fine-tuned YOLOv5s on 83 classes combining pruned COCO objects with task-specific digits, symbols, and letters projected in the robot environment; applied targeted augmentations for screen lighting robustness.",
      outcome:
        "Achieved real-time detection with stable convergence over 100 epochs and validated performance on held-out instances; supports downstream coordinate transforms and spatial mapping."
    },

    highlights: [
      "YOLOv5s real-time detection as the perception front-end for embodied robotics in Isaac Sim.",
      "83-class training mixture: pruned COCO objects + projected digits/symbols/letters for arcade navigation.",
      "Balanced evaluation: 8 classes × 100 robot-camera images; validated with confusion matrix.",
      "Targeted brightness augmentation for screen projections; preserved symbol orientation by disabling flips.",
      "Inference outputs (bbox, class, confidence) feed downstream perception/SLAM/cognitive modules."
    ],

    // Optional: add a dedicated 'vision' section (recommended for clarity)
    vision: {
      validation: [
        "Balanced validation set: 8 object classes × 100 images/class (800 total) captured from robot camera perspective in Isaac Sim.",
        "Images mixed before evaluation to reduce ordering bias; confusion matrix used to analyze class-level failure modes."
      ],
      trainingData: [
        "83 classes total, 554,551 annotations across 158,491 training images.",
        "COCO-derived objects dominate (~89.3%), digits (~10.2%), symbols/letters are rare (~0.5%).",
        "Pruned 21 COCO classes that are impractical or underrepresented to allocate capacity to task-critical symbols."
      ],
      augmentation: [
        "Brightness augmentation applied only to projected arcade screen data (original/bright/dark) to improve lighting robustness.",
        "Horizontal flip disabled to preserve semantic orientation of digits and directional symbols."
      ],
      results: [
        "Final losses (epoch 99): box 0.0392, obj 0.0324, cls 0.0144.",
        "Validation: Precision 0.71, Recall 0.63, mAP@0.5 0.66, mAP@0.5:0.95 0.47; best epoch 98."
      ]
    },

    // Confusion matrix image (you will add the PNG into /public/images/)
    confusionMatrix: {
      src: "/images/vision-confusion-matrix.png"
    }
  },

    {
    title: "EMG-Controlled Mechanical Gripper",
    description: "Myoelectric bionic gripper prototype for Cybathlon-style bottle-to-crate task using EMG-triggered servo actuation.",
    tech: ["Fusion 360", "Arduino", "C++", "Circuit Design", "Mechanical Design"],
    metrics: "EMG-triggered 90° servo close → hold → release sequence",

    image: "🦾",

    // --- Deep-dive content ---
    overview: {
      problem:
        "Translate noisy, low-amplitude forearm EMG into reliable, low-fatigue grasping for a multi-step manipulation task (pick bottle → place in crate → lift crate).",
      approach:
        "Designed an integrated mechanical + analog signal conditioning + threshold firmware pipeline to produce consistent actuation from a single deliberate flex.",
      outcome:
        "Functional prototype demonstrated stable grip and repeatable actuation sequence suitable for the target task."
    },

    systemBreakdown: {
      mechanical: [
        "Dual-layer claw: waterjet-cut aluminum (strength) + PLA (lightweight + rapid iteration)",
        "Rubber pads on inner surfaces to increase friction and reduce slippage",
        "Ergonomic PLA support frame housing electronics and providing one-handed operation"
      ],
      electrical: [
        "Instrumentation amplifier + bandpass filter (target muscle activity band)",
        "Half-wave rectifier + peak detector to produce a clean envelope for thresholding",
        "Additional gain stage to bring signal into reliable Arduino ADC range"
      ],
      firmware: [
        "Threshold-based detection to classify relaxed vs flexed state",
        "On trigger: servo rotates 90° to close gripper, holds for a set delay, then reopens",
        "Designed to avoid continuous flexing (reduces user fatigue)"
      ]
    },

    diagram: {
      src: "/images/emg-gripper-architecture.png",
    },

    // Put a YouTube embed OR use /videos/yourfile.mp4 (see Projects.jsx section below)
    video: {
      type: "drive",
      src: "https://drive.google.com/file/d/1m4brzPDam4v8ywOkMBgok30VipXVawLt/preview",
    },

    improvements: [
      "Replace PLA gears with metal or fiber-reinforced gears for durability under repeated load",
      "Switch rubber pads to compliant silicone liners to prevent shifting during use",
      "Reduce backlash and improve alignment in gear train for smoother actuation",
      "Refine claw geometry to increase contact area and improve grip stability",
      "Improve EMG robustness with better shielding/grounding and more consistent electrode placement"
    ]
  },

  {

    title: "3D Medical Imaging Segmentation",
    description: "CT scan processing pipeline for cardiovascular structure labeling and analysis",
    tech: ["3D Slicer", "Python", "Medical Imaging"],
    metrics: "Enhanced dataset usability for clinical applications",
    image: "🫀",

    // ✅ NEW: show 2 images in the modal
    gallery: {
      title: "Example 3D Models",
      images: [
        {
          src: "/images/lung-stl-preview.png",
        },
        {
          src: "/images/ribcage-stl-preview.png",
        }
      ]
    },
  


    overview: {
      problem:
        "Clinical CT data is difficult to interpret and reuse without structured anatomical segmentation and consistent labeling.",
      approach:
        "Used 3D Slicer to segment thoracic structures and cardiovascular anatomy, then exported clean 3D surface models and created markups for review.",
      outcome:
        "Generated labeled 3D models (e.g., lungs/ribcage/pericardium + heart structures) to improve visualization and dataset usability."
    },

    improvements: [
      "Standardize labeling conventions to improve multi-case consistency",
      "Add automated pre-processing steps (smoothing, threshold presets, QC checks)",
      "Create a reproducible export checklist for clinical-ready deliverables"
    ]
  },

  {
  title: "Talent Trade (Ignition Hacks)",
  description:
    "Full-stack web app for skill exchange—users can discover and connect with others to trade skills and learning goals.",
  tech: ["React", "Node.js", "Express.js", "PostgreSQL", "OpenAI API", "EmailJS", "Vercel"],
  metrics: "Hackathon build • End-to-end product demo",
  image: "🌐",

  // ✅ LIVE WEBSITE
  link: "https://ignition-hacks-mocha.vercel.app/",

  overview: {
    problem:
      "Make it easy for people to find the right learning/teaching match without endless browsing.",
    approach:
      "Built a full-stack matching-style experience with AI-assisted content and a clean UI.",
    outcome:
      "Deployed live on Vercel with a complete demo walkthrough."
  },

  highlights: [
    "Live, deployed web application with full user flow.",
    "React frontend with Node/Express backend and PostgreSQL database.",
    "OpenAI API integration for intelligent matching assistance.",
    "Email notifications for user connections.",
    "Built and shipped within a hackathon timeline."
  ],

  video: {
    type: "youtube",
    src: "https://www.youtube.com/embed/ITkE9ZP49Uo"
  }
},

];

export const experience = [
  {
    title: "AI / ML Researcher (Humanoid Robotics)",
    company: "Computational Neuroscience Research Group (CNRG), University of Waterloo",
    period: "Sep 2025 – Present",
    location: "Waterloo, ON",
    evaluation: "EXCELLENT",

    highlights: [
      "Contributing to the Spaun brain model (world’s largest functional brain model) using the Nengo neural simulation framework.",
      "Integrated spiking neural networks with perception and motor control for embodied cognition.",
      "Architected ROS2-based control pipeline for humanoid robot simulation in Isaac Sim.",
      "Developed YOLOv5-based vision system fine-tuned on combined datasets, achieving 85.8% overall accuracy (95.2% on digit classification)."
    ],

    skills: [
      "Nengo",
      "Spiking Neural Networks",
      "YOLOv5",
      "ROS2",
      "Isaac Sim",
      "Python",
      "Neural Simulation"
    ],

    poster: {
      title: "The Next Generation of SPAUN: Bridging Vision, SLAM, and Control",
      src: "/docs/spaun_poster.pdf"
    }
  },

  {
    title: "Software Developer (Co-op)",
    company: "Remsoft",
    period: "Jan 2025 – Apr 2025",
    location: "Ottawa, ON",
    evaluation: "EXCELLENT",

    highlights: [
      "Enhanced Stratus, a forest optimization web platform, using TypeScript, Angular, Node.js, and Python.",
      "Developed Op Tracker, a cross-platform mobile app, using Flutter and Dart.",
      "Implemented geospatial data upload, parsing, and visualization for large spatial datasets (shapefiles, GeoTIFFs).",
      "Debugged critical cross-platform issues through Agile collaboration and code reviews."
    ],

    skills: [
      "TypeScript",
      "Angular",
      "Node.js",
      "Python",
      "Flutter",
      "Geospatial Data",
      "Agile Development"
    ]
  },

  {
    title: "Quality Assurance Analyst (Co-op)",
    company: "OnCall Health (Qualifacts)",
    period: "May 2024 – Aug 2024",
    location: "Toronto, ON",
    evaluation: "OUTSTANDING",

    highlights: [
      "Conducted comprehensive UI/UX testing across web and mobile platforms.",
      "Identified 20+ issues using AWS and Datadog monitoring tools.",
      "Performed unit, regression, exploratory, and Postman API testing in Agile Scrum environment."
    ],

    skills: [
      "QA Testing",
      "Postman",
      "AWS",
      "Datadog",
      "Agile Scrum",
      "UI/UX Validation"
    ]
  },

  {
    title: "Research Assistant",
    company: "Improlive",
    period: "May 2023 – Aug 2023",
    location: "Toronto, ON",

    highlights: [
      "Performed 3D segmentation and anatomical modeling of CT scans using 3D Slicer.",
      "Labeled thoracic structures including heart, lungs, ribcage, ventricles, atria, and aorta.",
      "Improved dataset usability for downstream clinical and imaging research."
    ],

    skills: [
      "3D Slicer",
      "Medical Imaging",
      "CT Segmentation",
      "Anatomical Modeling"
    ]
  }
];

export const skills = {
  Languages: ["Python", "C++", "JavaScript/TypeScript", "MATLAB", "Java", "C#"],
  "ML/AI": ["PyTorch", "YOLOv5", "Nengo", "Whisper", "OpenAI APIs", "TensorFlow"],
  Robotics: ["ROS2", "Isaac Sim", "Arduino"],
  Development: ["React", "Node.js", "Angular", "Django", "Flutter", "Git"],
  Tools: ["AWS", "GCP", "Postman", "Datadog", "Docker"]
};

export const beyondWork = {
  photos: [
    { src: "/images/jeep-1.jpg", alt: "Red Jeep Wrangler off-roading" },
    { src: "/images/jeep-2.jpg", alt: "Jeep adventure photo"},
    { src: "/images/jeep-3.jpg", alt: "Jeep adventure photo" },
    { src: "/images/jeep-4.jpg", alt: "Jeep adventure photo" }
  ],

  travel: [
    { src: "/images/travel-1.jpg" },
    { src: "/images/travel-2.jpg"},
    { src: "/images/travel-3.jpg"},
    { src: "/images/travel-4.jpg"}
  ],

  music: {
    title: "Music",
    type: "drive",
    src: "https://drive.google.com/file/d/1oilfUUW1zfXHWODu2v3CEaVUzYVOCJDR/preview?usp=drive_link"
  }
};
