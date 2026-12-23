const data ={
"bio": [
  "Hi, I'm Frank Feng, a Master's student in Biostatistics at Harvard University. I completed my undergraduate studies in Data Science and Biology at Emory University.",
  "I am interested in the intersection of Machine Learning, Generative AI, and healthcare, with a focus on building reliable AI systems and optimizing deep learning models. I enjoy applying data-driven and statistical methods to real-world biomedical problems, translating theory into practical and scalable solutions.",
  "I value collaboration, clear communication, and engineering rigor, and I am motivated to contribute meaningfully as a team member in fast-paced, applied settings."
],
skills: {
  "Programming":[
    "Python",
    "R",
    "SQL"  
  ],
  "Data & Statistics": [
    "Regression Analysis",
    "Probability Theory",
    "Statistical Modeling",
    "Causal Inference",
    "Survival Analysis",
    "Longitudinal Analysis"
  ],
  "Machine Learning": [
    "PyTorch",
    "TensorFlow",
    "XGBoost",
    "Transformers",
    "Deep Neural Network (DNN)",
    "Diffusion Models",
    "Fine-tuning",
    "Feature Engineering"
  ],
  "LLM & Agent Systems": [
    "RAG",
    "MCP Framework",
    "Prompt Engineering",
    "LoRA",
    "FlashAttention"
  ],
  "Visualization & Tools": [
    "Tableau",
    "Git",
    "Linux",
    "Bash",
    'Docker'
  ],
  "Biology": [
    "Epidemiology",
    "Genetics",
    "Genomics",
    "Evolutionary Biology"
  ]
}
,
  "experience": [
    {
      "title": "Roche Diagnostics",
      "duration": "May 2026 - Aug 2026",
      "subtitle": "Bioinformatics Data Science Intern",
      "details": [
        "Modeled DNA sequencing pipeline runtime, reducing HPC cluster congestion and improving job execution speed by 11.7%.",
        "Built a Streamlit dashboard backed by Bash scripts and SQLite to monitor CPU/GPU utilization and diagnose job performance.",
        "Implemented Git-based CI/CD workflows for model versioning and deployment, achieving a 7.3% runtime prediction error rate.",
        "Analyzed internal agent chatbot queries using SQL and designed new skills, improving tool-calling accuracy by 24%."
      ],
      "tags": ["Bioinformatics","Data Science","Optimization"],
      "icon": "dna"
    },
    {
      "title": "Digital China",
      "duration": "Jun 2025 - Aug 2025",
      "subtitle": "AI Intern",
      "details": [
        "Architected a planning framework with structured tool calling, enhancing LLM-based AI agent performance in digital HR scenarios.",
        "Applied model optimization using LoRA and FlashAttention fine-tuning models improving efficiency for scenario-specific tasks.",
        "Integrated a LangChain-orchestrated MCP and RAG pipeline, improving API call success accuracy by 28%.",
        "Increased Qwen's performance accuracy from 32% to 86% on scenario-specific evaluations through targeted fine-tuning strategies."
      ],
      "tags": ["AI Agent","LLM","Fine-tuning"],
      "icon": "laptop"
    }  ]
    ,
  "research":[
    {
      "title": "Harvard T.H. Chan School of Public Health",
      "duration": "Sep 2026 - Present",
      "subtitle": "Master's Thesis · Antibody Signals Beyond Age and Sex Across Diseases · Advisor: Junwei Lu",
      "details": [
        "Investigated which diseases carry a plasma IgG antibody signal beyond age and sex, using MIPSA profiles covering ~15,000 human proteins from Mass General Brigham Biobank.",
        "Fitted L2-penalized logistic regression and Random Forest with nested cross-validation, measuring the gain in pooled out-of-fold AUC over an age-and-sex baseline.",
        "Assessed gains by paired bootstrap with Benjamini–Hochberg correction; found disease-associated proteins with Fisher's exact and age- and sex-stratified hypergeometric tests.",
        "Found significant AUC gains of 0.09–0.12 in 4 of 88 diseases (SLE, chronic liver disease, cirrhosis, type 1 diabetes); recovered the SLE autoantigen RO60 and flagged ST8SIA4 as a new candidate (BH-adjusted P = 0.004)."
      ],
      "tags": ["Biostatistics","Machine Learning","Proteomics"],
      "icon": "dna"
    },
    {
      "title": "Harvard T.H. Chan School of Public Health",
      "duration": "Mar 2026 - Present",
      "subtitle": "Graduate Research Assistant · Peptide 3D Structure and Seroprevalence · Advisor: Junwei Lu",
      "details": [
        "Investigated whether peptide structures add predictive information beyond sequence features, using the 253K peptide library and PhIP-seq seroprevalence data.",
        "Built a scalable GPU pipeline using ESMFold to predict peptide structures, and RFDiffusion and ESM-IF1 to extract pairwise residue embeddings.",
        "Benchmarked sequence- and structure-based representations with Transformer and traditional classifiers, reaching a preliminary test AUROC of 0.75.",
        "Identified epitope sequences using BLAST and Fisher's exact test; a candidate CHIKV epitope distinguished seropositive from seronegative individuals with an AUC of 0.97."
      ],
      "tags": ["PhIP-seq","ESMFold","Transformers"],
      "icon": "flask"
    },
    {
      "title": "Emory University",
      "duration": "Nov 2023 - May 2025",
      "subtitle": "Undergraduate Researcher",
      "details": [
        "Conducted honors thesis optimizing ML workflow for drug-drug interaction (DDI) prediction achieving 88.9% accuracy.",
        "Structured 1M+ DDI entries using LLMs applying Pandas and web scraping for feature engineering on 2K drugs.",
        "Optimized algorithms including KNN, Random Forest, XGBoost, and DNN improving predictive robustness and efficiency.",
        "Built DNN model achieving 200% F1-score improvement for minority DDI classes through SMOTE.",
        "Published in Journal of Biomedical Informatics demonstrating novel multi-feature approach for enhanced DDI prediction."
      ],
      "tags": [
        "Statistical Modeling",
        "Visualization",
        "Imbalanced dataset analysis"
      ],
      "icon": "capsules"
    },
    {
      "title": "Emory Goizueta Business School",
      "duration": "Aug 2024 – May 2025",
      "subtitle": "Data Analyst",
      "details": [
        "Analyzed artist-specific stylistic influence on Stable Diffusion using Python-based prompt mining and prompt engineering techniques.",
        "Processed and visualized 1,500+ text-to-image prompts using Pandas and Matplotlib to uncover prompt-pattern distributions.",
        "Clustered prompt embeddings to identify dominant stylistic keywords, refining artist-specific prompt templates.",
        "Developed an interactive JavaScript dashboard benchmarking 25 artists' influence on Stable Diffusion using Hugging Face pre-trained models.",
      ],
      "tags": [
        "Data Analysis",
        "Prompt Engineering",
        "Stable Diffusion",
      ],
      "icon": "bar-chart"
    },
    {
      "title": "Emory AI Center",
      "duration": "Jun 2024 – Aug 2024",
      "subtitle": "Machine Learning Researcher",
      "details": [
        "Fine-tuned Stable Diffusion models with poisoned training images to protect artists' copyrights against unauthorized generative use.",
        "Led a 12-member research team fine-tuning 20+ diffusion models on HPC clusters using DreamBooth over a 100K-artwork dataset.",
        "Designed and executed large-scale model evaluation experiments, presenting results to 200+ AI researchers at a poster session.",
      ],
      "tags": [
        "PyTorch",
        "Stable Diffusion",
        "HPC",
      ],
      "icon": "palette"
    },
    {
      "title": "Chang'an University Intelligent Transportation System Center",
      "duration": "May 2023 – Aug 2023",
      "subtitle": "Data Analyst",
      "details": [
        "Improved truck axle type detection accuracy by enhancing CNN-based traffic image analysis pipelines.",
        "Cleaned and preprocessed 18K+ traffic images, integrating attention mechanisms into the CNN architecture.",
        "Conducted ablation studies on an improved YOLOv5s model, achieving 1.5% higher accuracy and 25% faster detection speed.",
        "Published findings at an international conference demonstrating a lightweight vehicle axle recognition model.",
        "Built a MySQL-backed data pipeline for storing and querying image annotations for model training and validation."
      ],
      "tags": [
        "CNN",
        "Computer Vision",
        "MySQL",
        "Ablation Study"
      ],
      "icon": "camera"
    }    
  ],
  "education": [
    {
      "title": "M.S. in Biostatistics",
      "duration": "2025 - 2026",
      "subtitle": "Harvard University, Boston",
      "details": ["GPA: 3.96/4.0"],
      "tags": [],
      "icon": "graduation-cap"
    },
    {
      "title": "B.S. in Data Science with Biology Track (Highest Honors)",
      "duration": "2021 - 2025",
      "subtitle": "Emory University, Atlanta",
      "details": ["GPA: 3.96/4.0"],
      "tags": [],
      "icon": "graduation-cap"
    }
  ],
  "contactLinks": [
    {
      "label": "Email",
      "link": "mailto:frankfeng1202@gmail.com",
      "icon": "fa fa-envelope"
    },
    {
      "label": "LinkedIn",
      "link": "https://www.linkedin.com/in/qiuyang-feng/",
      "icon": "fa-brands fa-linkedin"
    },
    {
      "label": "GitHub",
      "link": "https://github.com/FrankFengF",
      "icon": "fa-brands fa-github"
    }
  ],
  "footer": [
    {
      "label": "Links",
      "data": [
        {
          "text": "Buy me a coffee",
          "link": "https://www.buymeacoffee.com/r194dME8y"
        },
        {
          "text": "Github",
          "link": "https://github.com/vinaysomawat/vinaysomawat.github.io"
        }
      ]
    },
    {
      "label": "Pages",
      "data": [
        {
          "text": "Trekking & Himalayan Pass Adventures",
          "link": "./pages/adventure.html"
        },
        {
          "text": "Generate JSON data",
          "link": "./pages/json-generator.html"
        }
      ]
    },
    {
      "label": "copyright-text",
      "data": [
        "Built with HTML, CSS, JavaScript, and ❤️"
      ]
    }
  ]
}

export const bio = data.bio;

export const skills = data.skills;

export const research = data.research;

export const experience = data.experience

export const education = data.education

export const contactLinks = data.contactLinks



export const selectedProjects = [
  "Drug-drug-interaction-prediction",
  "Airbnb-Price-Prediction",
  "antibody_signal_across_diseases",
  "AC215_Toktik"
];

// Projects that are not (yet) public on GitHub, shown as static cards
export const manualProjects = [
  {
    name: "VectorScan peptide library design",
    description:
      "Identifies sequences in the VectorScan PhIP-seq library whose peptides are reactive in more people, and the organisms carrying them. Developed on the CDC territories cohort (62 people).",
    language: "Python",
    status: "Ongoing",
  },
];

export const publications = [
  {
    title: "A Multi-feature Machine Learning Framework for Drug-Drug Interaction Prediction",
    venue: "Journal of Biomedical Informatics",
    year: "2025",
    authors: "Qiuyang Feng, Xiao Huang",
    link: "https://www.sciencedirect.com/science/article/abs/pii/S1532046425001522?via%3Dihub",
    description: "Designed a similarity-based ML framework achieving strong performance on minority DDI classes."
  },
  {
    title: "Improved YOLOv5s Lightweight Vehicle Axle Recognition Model",
    venue: "IEEE International Conference on Smart Applications, Communications and Networking (SmartNets 2024)",
    year: "2024",
    authors: "Qiuyang Feng, Fuxiang Chen, Xingle Feng",
    link: "https://ieeexplore.ieee.org/document/10577686",
    description: "Proposed a lightweight YOLOv5s-based model improving axle detection accuracy and inference speed."
  },
  {
    title: "Routine: A Structural Planning Framework for LLM Agent Systems in Enterprise",
    venue: "arXiv preprint (2507.14447)",
    year: "2025",
    authors: "Guancheng Zeng, Xueyi Chen, Jiawang Hu, Shaohua Qi, Yaxuan Mao, Zhantao Wang, Yifan Nie, Shuang Li, Qiuyang Feng, Pengxu Qiu, Yujia Wang, Wenqiang Han, Linyan Huang, Gang Li, Jingjing Mo, Haowen Hu",
    link: "https://arxiv.org/abs/2507.14447",
    description:
      "Proposes Routine, a structural planning framework for enterprise-scale LLM agent systems, enabling reliable tool orchestration, task decomposition, and reusable execution routines in complex organizational workflows."
  }
];

export const footer = [
  {
    label: "copyright-text",
    data: [
      "Interests: 🎸 Guitar, 🎹 Piano, 🍳 Cooking, 🥾 Hiking, 🔮 Astrology... More in the future!!!",
      "© 2026 Frank Feng"
    ],
  },
];
