export const portfolioData = {
  name: "Ramsha Jat",
  title: "AI Engineer",
  location: "Karachi, Pakistan",
  email: "ramshajat3@gmail.com",
  phone: "+92 305 299 5346",
  linkedin: "https://www.linkedin.com/in/ramsha-jat",
  github: "https://github.com/ramsha-jat",
  ieee: "https://ieeexplore.ieee.org/document/11072704",
  bio: [
    "I'm an AI Engineer with deep expertise in machine learning, deep learning, large language models, and NLP. Currently pursuing my Master's in Computer Science at FAST National University Karachi while simultaneously working as an AI Engineer at Infovibes.",
    "My passion is translating cutting-edge research—particularly in LLMs and neural networks—into production systems that genuinely move the needle for businesses. I've shipped everything from trading chatbots and medical Q&A systems to private GPT deployments on Azure.",
    "I bring clean code practices, creative problem-solving, and a strong research background to every project. Known for thriving in fast-paced, collaborative environments where the work actually matters.",
  ],
  roles: [
    "AI Engineer",
    "LLM Systems Builder",
    "NLP Researcher",
    "Deep Learning Engineer",
    "ML Systems Architect",
  ],
  stats: [
    { value: 2, suffix: "+", label: "YEARS EXP" },
    { value: 8, suffix: "+", label: "PROJECTS" },
    { value: 1, suffix: "", label: "PUBLICATIONS" },
  ],
  education: [
    {
      degree: "M.Sc. Computer Science",
      school: "FAST National University Karachi",
      period: "2025 – 2027 (In Progress)",
      gpa: "CGPA: 4.0 / 4.0",
      color: "green" as const,
      courses: ["Theory of Computation", "Agentic AI", "Advanced Algorithm Analysis", "NLP", "Research Methodology"],
    },
    {
      degree: "B.Sc. Computer Science",
      school: "Sukkur Institute of Business Administration",
      period: "2019 – 2023",
      gpa: "CGPA: 3.3 / 4.0 · HEC Fully Funded Scholar",
      color: "cyan" as const,
      courses: ["Machine Learning", "Data Science", "NLP", "Image Processing", "Artificial Intelligence"],
    },
  ],
  expertise: [
    {
      tag: "LLM",
      title: "Large Language Models & Agents",
      desc: "Fine-tuning, RAG architectures, multi-step agentic workflows. OpenAI GPT, Claude AI, Gemini, Hugging Face Transformers.",
    },
    {
      tag: "NLP",
      title: "Natural Language Processing",
      desc: "Text classification, sentiment analysis, BERT, transformer architectures, NMT. IEEE-published research on TransFINN.",
    },
    {
      tag: "CV",
      title: "Computer Vision",
      desc: "Object detection, image classification, deep learning with PyTorch and TensorFlow. Skin cancer detection, emotion recognition.",
    },
    {
      tag: "MLO",
      title: "MLOps & Deployment",
      desc: "Model serving, Docker, AWS EC2, Azure, Vercel, Render. CI/CD with GitHub Actions. GPU training with CUDA.",
    },
    {
      tag: "API",
      title: "AI-Powered APIs & Backends",
      desc: "FastAPI, Flask, Django, Node.js. Integrating LLMs with external tools, databases, and automation pipelines with N8N/Flowise.",
    },
    {
      tag: "RES",
      title: "AI Research",
      desc: "Academic NLP research under Dr. Muhammad Rafi. Published in IEEE Access 2025. Active MS researcher in Agentic AI systems.",
    },
  ],
  techs: [
    "Python", "PyTorch", "TensorFlow", "CUDA", "Scikit-learn",
    "OpenAI GPT", "Claude AI", "Gemini", "Hugging Face", "LangChain",
    "FastAPI", "Django", "Flask", "Node.js", "MongoDB",
    "MySQL", "Docker", "AWS EC2", "Azure", "Vercel",
    "N8N", "Flowise", "Livekit", "Heygen", "React",
    "JavaScript", "TypeScript", "FAISS", "BERT", "Transformers",
  ],
  projects: [
  {
    title: "Azure-Based Private GPT for Military Drone Assistance",
    slug: "azure-private-gpt",
    year: "2025",
    desc: "Secure private GPT chatbot deployed on Azure using Gemini and Grok with FAISS vector search and a React TypeScript frontend.",
    tags: ["Azure", "Gemini", "FAISS", "React TS", "Firebase"],

    problem:
      "Military personnel required a secure AI assistant capable of answering questions from classified operational documents while ensuring data privacy and preventing information leakage to public LLM services.",

    architecture:
      "Developed a Retrieval-Augmented Generation (RAG) system using FAISS for semantic search, Gemini and Grok LLMs for response generation, React TypeScript frontend, Python backend, Firebase authentication, Azure cloud infrastructure, and Vercel deployment.",

    impact:
      "Enabled fast and secure retrieval of mission-critical information, significantly reducing document search time while maintaining privacy through Azure-hosted infrastructure.",

    future:
      "Enhance with multimodal document understanding, voice-based interaction, role-based authorization, and support for additional military knowledge sources.",

    link: "#",
  },

  {
    title: "Skin Cancer Detection — ISIC 2020",
    slug: "skin-cancer-detection",
    year: "2025",
    desc: "Deep learning-based skin cancer classification system integrated with an LLM-powered mobile application for diagnosis assistance.",

    tags: ["PyTorch", "Computer Vision", "LLM", "Mobile App"],

    problem:
      "Early skin cancer diagnosis is difficult due to limited specialist availability and delayed clinical assessments, particularly in remote regions.",

    architecture:
      "Built a multi-class CNN model trained on the ISIC 2020 dataset using PyTorch. Integrated the prediction model into a mobile application with an LLM providing diagnosis explanations, precautions, and treatment recommendations.",

    impact:
      "Improved accessibility to preliminary skin disease assessment while providing AI-assisted clinical guidance for users and healthcare professionals.",

    future:
      "Integrate dermoscopic image segmentation, larger datasets, explainable AI (XAI), and cloud-based telemedicine support.",

    link: "#",
  },

  {
    title: "DR Patient Q&A System",
    slug: "dr-patient-qa-system",
    year: "2024",
    desc: "BERT-powered question answering system trained on doctor-patient conversations for context-aware healthcare assistance.",

    tags: ["BERT", "NLP", "Python", "Healthcare"],

    problem:
      "Patients often struggle to retrieve accurate medical information from lengthy consultation records, while doctors spend significant time answering repetitive questions.",

    architecture:
      "Fine-tuned BERT on doctor-patient conversation transcripts to provide contextual question answering through a Python-based backend and NLP pipeline.",

    impact:
      "Reduced information retrieval time while improving patient understanding and accessibility to consultation knowledge.",

    future:
      "Expand to multilingual healthcare support, integrate medical knowledge graphs, and deploy with hospital information systems.",

    link: "#",
  },

  {
    title: "Forex Market Prediction with Claude AI",
    slug: "forex-market-prediction",
    year: "2024",
    desc: "AI-powered Forex prediction system leveraging Claude AI and structured economic calendar data.",

    tags: ["Claude AI", "Forecasting", "Python", "Finance"],

    problem:
      "Forex traders face difficulties interpreting large volumes of economic indicators and financial events that influence market movements.",

    architecture:
      "Processed structured economic calendar data through custom preprocessing pipelines and leveraged Claude AI to generate predictive market insights and trading recommendations.",

    impact:
      "Provided data-driven market analysis, enabling traders to make faster and more informed trading decisions.",

    future:
      "Integrate live market APIs, technical indicators, reinforcement learning, and automated trading strategies.",

    link: "#",
  },

  {
    title: "English → Sindhi Neural Machine Translation",
    slug: "english-sindhi-nmt",
    year: "2023",
    desc: "Transformer-based Neural Machine Translation model for English to Sindhi translation.",

    tags: ["TensorFlow", "Transformers", "NLP", "NMT"],

    problem:
      "Limited high-quality translation systems exist for low-resource languages such as Sindhi, creating barriers to digital accessibility.",

    architecture:
      "Implemented a Transformer encoder-decoder architecture using TensorFlow and Keras NLP with custom WordPiece tokenizers trained on large bilingual corpora.",

    impact:
      "Improved translation quality for English-Sindhi text and contributed toward NLP research for low-resource languages.",

    future:
      "Expand to multilingual translation, larger datasets, and deployment through web and mobile applications.",

    link: "#",
  },

  {
    title: "Employee Emotion Detection (FYP)",
    slug: "employee-emotion-detection",
    year: "2022",
    desc: "Real-time computer vision system for employee emotion recognition and workplace analytics.",

    tags: ["Computer Vision", "Deep Learning", "OpenCV", "HR-AI"],

    problem:
      "Organizations lack automated solutions to monitor employee emotional well-being, making it difficult to identify dissatisfaction and predict workforce attrition.",

    architecture:
      "Developed a facial emotion recognition pipeline using deep learning and OpenCV with timestamp-based logging, employee identification, and analytics dashboards for HR insights.",

    impact:
      "Enabled continuous workplace emotion monitoring and generated analytics useful for employee satisfaction assessment and churn prediction.",

    future:
      "Integrate multimodal emotion recognition, speech analysis, real-time dashboards, and enterprise HR platforms.",

    link: "#",
  },
],
  experience: [
    {
      date: "JAN 2026 – PRESENT",
      role: "AI Engineer",
      company: "Infovibes",
      points: [
        "Developed AI-powered automation pipelines using LLMs to optimize business processes and reduce manual workload.",
        "Engineered conversational AI systems including chatbots with context-aware responses and multi-step task handling.",
        "Integrated LLMs with external tools, databases, and APIs to enable end-to-end automated workflows.",
      ],
    },
    {
      date: "JAN 2025 – DEC 2025",
      role: "AI Engineer",
      company: "Synaptics Solutions",
      points: [
        "Designed and deployed AI-driven solutions leveraging LLMs, deep learning architectures, and custom APIs.",
        "Collaborated with cross-functional teams to develop and integrate intelligent systems for enterprise clients.",
      ],
    },
    {
      date: "2023 – DEC 2024",
      role: "AI Engineer & Research Assistant",
      company: "FAST National University Karachi",
      points: [
        "Conducted NLP research under Dr. Muhammad Rafi, focusing on text classification and sentiment analysis.",
        "Served as AI Lab Instructor, mentoring students on hands-on AI concepts and tools.",
        "Published TransFINN paper in IEEE Access, 2025.",
      ],
    },
    {
      date: "2023",
      role: "AI Engineer & Python Developer",
      company: "FasTech Systems (PVT.)",
      points: [
        "Built trading chatbots using Claude AI, LangChain, and LLMs with Python integrations.",
        "Developed custom NLP pipelines and APIs; trained models using PyTorch, TensorFlow, and CUDA.",
      ],
    },
  ],
  awards: [
    "Sindh Talent Hunt Program — Sukkur IBA University, 2019",
    "HEC Fully Funded Merit Cum-Need-Based Scholarship — 2021",
    "Runner Up, Robotic Competition (Solar Panel Cleaning System) — Tech Fest @ SIBA 2023",
  ],
  certifications: [
    { name: "ChatGPT Prompt Engineering for Developers", org: "DeepLearning.AI", year: "2023" },
    { name: "Data Structures and Algorithms", org: "UC San Diego · Coursera", year: "2023" },
    { name: "Mathematical Thinking in Computer Science", org: "UC San Diego · Coursera", year: "2023" },
    { name: "AI Internship", org: "FasTech Systems", year: "2023" },
  ],
};