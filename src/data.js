export const personalInfo = {
  name: "Chinthakunta Shaik Hameed",
  email: "hameedshaik786.01@gmail.com",
  phone: "+91 6302972086",
  github: "https://github.com/hameedshaik2345",
  linkedin: "https://www.linkedin.com/in/shaik-hameed-chinthakunta-2b597a275/",
  role: "Full Stack Developer & AI Enthusiast",
  about: "A passionate Computer Science student specializing in Big Data and Analytics, with a strong foundation in full-stack development, machine learning, and AI. Constantly exploring new technologies to build impactful software solutions."
};

export const education = [
  {
    institution: "SRM University, Andhra Pradesh",
    degree: "B.Tech in Computer Science and Engineering",
    specialization: "Big Data and Analytics",
    duration: "2023 - Ongoing",
    score: "CGPA: 9.20/10 (till 6th semester)",
  },
  {
    institution: "Rao's Junior College, Nandyal",
    degree: "Intermediate (MPC)",
    duration: "2021 - 2023",
    score: "96.6%",
  },
  {
    institution: "Good Shepherd E.M. School, Nandyal",
    degree: "SSC",
    duration: "2021",
    score: "99%",
  }
];

export const experience = [
  {
    role: "Software Development Intern",
    company: "TRINWO Solutions, Vizag",
    duration: "Jun 2025 - Aug 2025",
    project: "Hospital Consultancy Software",
    links: { website: "https://med-flow-blush-five.vercel.app/", code: "https://github.com/hameedshaik2345/MedFlow" },
    details: [
      "Developed an AI-based symptom analyzer and appointment booking system using the MERN stack (MongoDB, Express.js, React.js, and Node.js).",
      "Integrated an AI symptom analyzer to predict possible health issues and recommend suitable specialist doctors based on patient symptoms.",
      "Implemented secure authentication, role-based dashboards, appointment scheduling, and hospital/doctor management features.",
      "Integrated Google Maps API and designed responsive user interfaces for efficient hospital search, appointment booking, and patient record management."
    ]
  },
  {
    role: "Research Intern (Machine Learning)",
    company: "SRM University, AP",
    duration: "Jun 2025 - Aug 2025",
    project: "Vehicle Mobility Prediction (LSTM & GRU)",
    links: { code: "https://github.com/hameedshaik2345/Next_RSU_Prediction" },
    details: [
      "Developed and optimized LSTM and GRU models for vehicle mobility and RSU connectivity prediction using time-series data.",
      "Implemented preprocessing techniques including sequence windowing, normalization, feature engineering, and time-aware train-test splitting.",
      "Evaluated model performance using metrics such as RMSE and MAE, and improved prediction accuracy through hyperparameter tuning.",
      "Visualized mobility prediction trends and documented research findings for intelligent transportation system applications."
    ]
  }
];

export const projects = [
  {
    title: "Hospital Consultancy Management System",
    subtitle: "(MERN Stack, AI Symptom Analyzer)",
    description: "Developed a full-stack Hospital Consultancy Management System using the MERN Stack to manage patient registrations, appointments, doctor consultations, and medical records. Integrated an AI-powered Symptom Analyzer that evaluates patient symptoms and provides preliminary health insights to assist healthcare professionals. Implemented secure authentication, RESTful APIs, and interactive dashboards for efficient healthcare management and real-time patient monitoring.",
    links: { code: "https://github.com/hameedshaik2345/MedFlow", website: "https://med-flow-blush-five.vercel.app/" }
  },
  {
    title: "OpenBin — AI Powered Smart Recycling Ecosystem",
    subtitle: "(SIH 2025)",
    description: "Built a full-stack smart recycling platform using the MERN Stack (MongoDB, Express.js, React.js, Node.js), integrating IoT kiosks, AI-powered waste classification, and cloud services for automated recycling workflows. Developed secure REST APIs, MongoDB-based data management, and interactive dashboards for reward tracking, real-time analytics, and sustainability reporting, while implementing bottle detection and size estimation using YOLOv8 and OpenCV.",
    links: { code: "https://github.com/hameedshaik2345/OpenBin", website: "https://openbin-chi.vercel.app/" }
  },
  {
    title: "Automated Resume Screening Software",
    subtitle: "(AI/ML + NLP + Python)",
    description: "Built an intelligent resume screening system that automatically ranks candidate resumes based on job description relevance using NLP and machine learning techniques. Implemented text preprocessing, TF-IDF vectorization, and similarity scoring to match resumes with job requirements. Developed a backend pipeline for resume parsing and scoring, enabling faster and unbiased candidate shortlisting.",
    links: { code: "https://github.com/hameedshaik2345/AutomatedResumeScreeining", website: "https://resume-screener-sand.vercel.app/" }
  }
];

export const skills = {
  "Programming Languages": ["C", "C++", "Python"],
  "Web Development": ["React.js", "JavaScript", "TypeScript", "Node.js", "Express.js", "FASTAPI", "RESTAPIs"],
  "Database": ["MySQL", "MongoDB (RDBMS concepts, SQL optimization)"],
  "AI/ML & Data Science": ["Regression & Classification Models", "NLP", "Prompt Engineering", "Generative AI Basics", "Feature Engineering", "Data Cleaning & Preprocessing", "Data Visualization", "Model Evaluation", "OpenCV", "YOLO", "Train-Test Splits", "Time-Series Forecasting", "PyTorch", "TensorFlow", "NumPy", "Pandas", "Scikit-Learn", "Neural Networks", "ML Fundamentals", "EDA"],
  "Core CS Concepts": ["Data Structures & Algorithms", "Operating Systems basics", "Computer Networks", "OOPS Concepts", "Computer Architecture"],
  "Tools & Platforms": ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Vercel", "MS Excel", "Postman", "XAMPP", "Google Colab", "Netlify"]
};

export const achievements = [
  "Smart India Hackathon (SIH) 2025 — National Finalist (PS ID: 25046)",
  "Certified Full Stack Developer By Udemy (MERN Stack)."
];
