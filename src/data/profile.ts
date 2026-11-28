export const profile = {
  name: "Bibek Kumar Sah",
  title: "AI/ML Engineer · Computer Science & Engineering student",
  education:
    "B.Tech in Computer Science and Engineering, specializing in Artificial Intelligence and Machine Learning",
  expectedGraduation: "2027",
  positioning:
    "Building intelligent systems. Learning through experimentation. Connecting through technology.",
  introduction:
    "I’m a computer science student focused on AI and machine learning. I learn by turning ideas into working software, then testing and improving what I build.",
  about:
    "I’m studying Computer Science and Engineering with a focus on Artificial Intelligence and Machine Learning. I’m drawn to the point where software and intelligent systems meet: taking an idea, making it run, and learning from what happens. My current academic work explores how OCR and machine learning can help interpret handwritten medicine names. It has made the hard parts of applied AI tangible: messy inputs, limited data, uncertain predictions, and the need to validate every step.",
  philosophy:
    "I don’t expect to know everything. I stay curious, experiment, and improve through practical implementation. I care about the engineering around a model as much as the model itself: how data moves, where errors appear, and what a system still needs before it can be trusted.",
  links: {
    email: "bibek98sah@gmail.com",
    github: "https://github.com/Bibekksah",
    linkedin: "https://www.linkedin.com/in/bibekkumarsah/",
    x: "https://x.com/Bibek_Kumar_Sah",
  },
  project: {
    slug: "prescription-ai",
    title: "Handwritten Prescription Recognition",
    eyebrow: "Ongoing academic project",
    repository: "https://github.com/Bibekksah/Doctor-s_Handwritten_Prescription",
    experimentLog: "https://github.com/Bibekksah/Doctor-s_Handwritten_Prescription/blob/main/docs/EXPERIMENT_LOG.md",
    summary:
      "An experimental system exploring how image processing, OCR, and machine learning could identify medicine names in handwritten prescriptions and surface candidate matches for verification.",
    objective:
      "Explore a workflow that turns a handwritten prescription image into readable text candidates and supporting medicine information, while making uncertainty and validation needs visible.",
    contribution:
      "My work has covered dataset preparation and analysis, image preprocessing, data loading, model training and evaluation, OCR integration, medicine-name prediction, and backend API development.",
    stack: ["Python", "PyTorch", "PaddleOCR", "ONNX Runtime", "FastAPI", "SQLAlchemy"],
    evaluation: {
      model: "ML-003 · ResNet-18 transfer learning",
      accuracy: "89.10%",
      weightedF1: "88.65%",
      samples: "780 held-out images",
      classes: "78 medicine classes",
      caveat: "Dataset-specific word-image classification. This is not a measure of real-world or clinical reliability.",
      previousBaselines: "22.69% test accuracy for the baseline CNN and 19.23% for the improved CNN.",
    },
    integration: {
      regions: 36,
      medicine: 0,
      review: 27,
      nonMedicine: 9,
      note: "A logged integration run processed one full prescription image. The repository explicitly says this is not a whole-prescription accuracy benchmark.",
    },
    datasetSources: ["Doctor’s Handwritten Prescription BD", "Mendeley prescription dataset"],
    dataset: {
      images: "4,680 handwritten word images",
      training: "3,120",
      validation: "780",
      testing: "780",
      classes: "78 medicine names",
    },
    workflow: [
      { number: "01", label: "Prepare", detail: "Inspect prescription images and prepare inputs for analysis." },
      { number: "02", label: "Recognize", detail: "Explore preprocessing and OCR for difficult handwriting." },
      { number: "03", label: "Predict", detail: "Generate medicine-name candidates with ML components." },
      { number: "04", label: "Verify", detail: "Connect candidate names to medicine information for review." },
    ],
    challenges: [
      "Handwriting varies from person to person.",
      "OCR errors can change a medicine name.",
      "Available training data is limited.",
      "Similar names make candidate matching difficult.",
    ],
  },
  experiments: [
    {
      title: "Spam Email Classifier",
      type: "NLP · Learning project",
      description:
        "A text-classification experiment using tokenization, stop-word removal, stemming, and TF-IDF, with comparisons across four scikit-learn classifiers and a command-line prediction flow.",
      stack: ["Python", "scikit-learn", "NLTK", "TF-IDF"],
      url: "https://github.com/Bibekksah/Spam_email_find",
    },
    {
      title: "House Price Regression",
      type: "Machine learning · Learning project",
      description:
        "A linear-regression exercise using generated house-price data, preprocessing and feature scaling, train/test evaluation, and visualization of predictions and errors.",
      stack: ["Python", "scikit-learn", "Pandas", "Matplotlib"],
      url: "https://github.com/Bibekksah/Liner_Regression_model",
    },
  ],
  skills: [
    {
      title: "Used in project work",
      note: "Tools and components explored in my prescription-recognition project.",
      items: ["Python", "PyTorch", "PaddleOCR", "ONNX", "FastAPI", "Image preprocessing"],
    },
    {
      title: "Areas I’m exploring",
      note: "Topics that shape my learning and the work I want to build next.",
      items: ["Machine learning", "Deep learning", "Computer vision", "OCR", "NLP", "Generative AI", "LLM applications", "Backend development"],
    },
    {
      title: "Programming practice",
      note: "Languages referenced in my coursework and public code.",
      items: ["Python", "C", "C++"],
    },
  ],
  focus: [
    "Strengthen my foundations in machine learning and deep learning.",
    "Explore computer vision, OCR, and evaluation on real-world inputs.",
    "Learn how to build reliable AI applications and backend services.",
    "Work toward useful LLM applications and open-source contributions.",
  ],
} as const;

export type Profile = typeof profile;
