/**
 * ============================================================
 *  SEMUA KONTEN WEBSITE ADA DI FILE INI.
 *  Edit teks di sini, tidak perlu menyentuh komponen.
 *
 *  FOTO: taruh file gambar di folder /public/images/...
 *  sesuai path yang tertulis di field `image` / `images`.
 *  Kalau file belum ada, website akan menampilkan kotak
 *  placeholder bertuliskan path yang harus kamu isi.
 * ============================================================
 */

export const PROFILE = {
  name: 'Naufal Atmaja Faadihilah',
  shortName: 'Naufal',
  brand: 'N. Atmaja',
  handle: '@Naoupal',
  location: 'Yogyakarta · Indonesia',
  roles: ['Data Scientist', 'ML Engineer', 'Data Analyst', 'Creative Designer'],
  tagline:
    'Computer Science student at Universitas AMIKOM Yogyakarta turning messy data into models, dashboards, and stories people can act on.',
  available: true,
  email: 'naufalatmaja.f@gmail.com',
  // Isi nomor WhatsApp format internasional tanpa "+" kalau mau ditampilkan, contoh: '6283814765454'
  whatsapp: '',
  resumeUrl: '/resume.pdf', // FILE: /public/resume.pdf
  /** FOTO HERO — foto di dalam lingkaran kuning. */
  heroImage: '/images/hero.jpg',
  /** true = heroImage adalah PNG transparan (cut-out) yang "keluar" dari lingkaran. */
  heroCutout: false,
  /** FOTO ABOUT — foto asli (portrait), misal foto kemeja putih. */
  aboutImage: '/images/about.jpg',
  /**
   * Form kontak: kosongkan = pesan dibuka di aplikasi email pengunjung (mailto).
   * Mau pesan masuk langsung ke inbox? Daftar gratis di https://web3forms.com,
   * lalu isi accessKey di bawah.
   */
  contactForm: {
    web3formsAccessKey: '',
  },
  socials: {
    github: 'https://github.com/Naoupal',
    linkedin: 'https://www.linkedin.com/in/naufal-atmaja-faadihilah/',
    instagram: '', // isi kalau mau, contoh: 'https://instagram.com/username'
  },
};

export const ABOUT = {
  heading: ['About Naufal Atmaja Faadihilah,', 'Data Scientist & ML Engineer'],
  paragraphs: [
    'I am an Informatics undergraduate at Universitas AMIKOM Yogyakarta, concentrating in Big Data & Software Engineering. I enjoy the whole data journey: cleaning millions of rows, exploring patterns, training deep learning models, and presenting the result so that non-technical people can decide with it.',
    'Before data, I spent years in multimedia: video editing, graphic design and social media strategy. That background is why I care about how insights look and feel, not only whether the numbers are right.',
  ],
  stats: [
    { value: 3.81, decimals: 2, suffix: '', label: 'GPA / 4.00' },
    { value: 16, decimals: 0, suffix: '+', label: 'Public repositories' },
    { value: 10, decimals: 0, suffix: '', label: 'Licenses & certificates' },
    { value: 4, decimals: 0, suffix: '+', label: 'Data competitions' },
  ],
};

export const TECH_STACK = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'Scikit-learn',
  'Pandas',
  'SQL / MySQL',
  'IndoBERT',
  'Computer Vision',
  'Tableau',
  'Streamlit',
  'Jupyter',
  'Git & GitHub',
];

export const CREATIVE_STACK = [
  'Data Storytelling',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Video Editing',
  'Graphic Design',
  'Social Media Strategy',
  'Figma',
  'Canva',
];

export type ExperienceType = 'Internship' | 'Part-time' | 'Cohort' | 'Freelance' | 'Full-time';

export interface Experience {
  role: string;
  company: string;
  type: ExperienceType;
  start: string; // format YYYY-MM
  end: string | null; // null = Present
  location: string;
  description: string;
  highlights: string[];
  skills: string[];
  image: string;
}

export const EXPERIENCES: Experience[] = [
  {
    role: 'IT Support & Technician Studio',
    company: 'Universitas AMIKOM Yogyakarta',
    type: 'Internship',
    start: '2026-10',
    end: null,
    location: 'Yogyakarta · On-site',
    description:
      'Managing daily operations, user services, and system administration across the computer laboratories, supporting both regular academic sessions and Free Lab usage for students.',
    highlights: [
      'Install and maintain hardware and software across lab workstations, including iMac stations',
      'Handle user service requests during academic and Free Lab sessions',
      'Assemble and upgrade PCs (e.g. RAM installs) and keep lab systems ready for each class',
      'Run camera and vMix live streaming / recording for seminars held in the labs',
      'Troubleshoot network, peripheral, and OS issues on the spot',
    ],
    skills: ['Hardware Installation', 'Software Installation', 'System Administration', 'Live Streaming (vMix)'],
    image: '/images/experience/amikom-it-support.jpg',
  },
  {
    role: 'Data Science Specialist Cohort',
    company: 'Asah led by Dicoding',
    type: 'Cohort',
    start: '2026-08',
    end: null,
    location: 'Indonesia · Remote',
    description:
      'Accepted into Asah 2026 (Dicoding × GoTo) on the Data Science Specialist path. Completed modules in Programming Logic, Git & GitHub, Basic AI, Data Processing, Exploratory Data Analysis, and Python for Data Science, then moved on to a team capstone with a real UMKM.',
    highlights: [
      'Accepted into the Asah 2026 Data Science Specialist learning path',
      'Building Sabana Adventure: a gear-rental platform with AI WhatsApp order extraction for a real UMKM',
      'Built end-to-end EDA projects such as Bike Sharing Analytics',
      'Strengthened Python, data processing and visualization fundamentals',
    ],
    skills: ['Data Science', 'Python', 'EDA', 'Data Visualization'],
    image: '/images/experience/asah-dicoding.jpg',
  },
  {
    role: 'Social Media Strategist',
    company: 'Upfriend! Agency',
    type: 'Part-time',
    start: '2026-06',
    end: null,
    location: 'Jakarta · Remote',
    description:
      'Developing and executing data-driven social media strategies that help brands increase visibility, engagement, and business growth.',
    highlights: [
      'Plan content strategy based on audience and performance data',
      'Analyse engagement metrics to refine each campaign',
      'Designed carousels for the #PartnerGrowthBisnismu campaign: marketing tips, AI tools, influencer strategy and holiday posts',
      'Report growth insights to clients',
    ],
    skills: ['Image Design', 'Statistical Data Analysis', 'Content Strategy'],
    image: '/images/experience/upfriend.jpg',
  },
  {
    role: 'Social Media Strategist',
    company: 'Mandiri Creative Production (Macro)',
    type: 'Part-time',
    start: '2021-08',
    end: '2022-09',
    location: 'Tangerang, Banten · Hybrid',
    description:
      'Fully responsible for managing and developing the strategy for all school social media platforms: Instagram feeds, reels, TikTok videos, and the official YouTube channel.',
    highlights: [
      'Owned the content calendar across Instagram, TikTok and YouTube',
      'Produced reels and videos from shooting to final edit',
      'Designed feed graphics with a consistent visual identity',
      'Helped build channels that today have 93 YouTube videos, 3.3K Instagram followers and 13.9K TikTok likes',
      'Produced content for the school podcast series',
    ],
    skills: ['Graphic Design', 'Video Editing', 'Social Media'],
    image: '/images/experience/macro.jpg',
  },
  {
    role: 'Creative Specialist',
    company: 'CV Putra Mahkota Utama (Codelix)',
    type: 'Internship',
    start: '2022-01',
    end: '2022-05',
    location: 'Tangerang, Banten · On-site',
    description:
      'Created compelling visual content and campaigns through video editing, graphic design, and social media management.',
    highlights: [
      'Edited promotional videos for company campaigns',
      'Designed marketing materials in Photoshop and Illustrator',
      'Managed social media publishing schedules',
      'Collaborated with the team on campaign concepts',
    ],
    skills: ['Adobe Photoshop', 'Adobe Illustrator', 'Video Editing'],
    image: '/images/experience/codelix.jpg',
  },
];

export const EDUCATION = [
  {
    school: 'Universitas AMIKOM Yogyakarta',
    degree: 'Bachelor of Computer Science (S.Kom.), Informatics',
    focus: 'Concentration in Big Data & Software Engineering',
    period: '2023 — 2027',
    score: 'GPA 3.81 / 4.00',
    notes: [
      'High School AI & Big Data Educational Roadshow Organizer',
      'Data Science & Analytics competitions: INDONERIS, Datavidia 10.0, Data Slayer 3.0, FindIT UGM',
      'Asah 2026 Cohort',
    ],
    logo: '/images/logos/amikom.png',
  },
  {
    school: 'SMK Mandiri 2 Balaraja',
    degree: 'Digital Communication and Media / Multimedia',
    focus: 'Graphic Design · Video Editing',
    period: '2020 — 2023',
    score: '',
    notes: [
      "Member of the Student Council's Documentation Division",
      "Co-founder of the school's Documentation & Social Media Team (video editor & graphic designer)",
    ],
    logo: '/images/logos/smk.jpg',
  },
];

/**
 * Prestasi, lomba yang diikuti & program.
 * kind: 'Award' (juara) | 'Participant' (peserta lomba) | 'Program'
 */
export type AchievementKind = 'Award' | 'Participant' | 'Program';

export const ACHIEVEMENTS: {
  title: string;
  issuer: string;
  date: string;
  kind: AchievementKind;
  credential?: string;
  note?: string;
}[] = [
  {
    title: '2nd Runner-Up — Data Mining',
    issuer: 'Indonesia National IT Competition (INDONERIS) 2025 · Universitas Amikom Purwokerto',
    date: 'Dec 2025',
    kind: 'Award',
    credential: '058/INDONERIS/2025',
    note: 'Project: Multimodal Fake News Detection (IndoBERT · MobileNetV3 · Wav2Vec2)',
  },
  {
    title: 'FindIT! UGM — Face Anti-Spoofing',
    issuer: 'Universitas Gadjah Mada · Kaggle competition',
    date: 'Apr 2026',
    kind: 'Participant',
    note: '96.76% local validation accuracy · 0.77257 public score',
  },
  {
    title: 'Datavidia 10.0',
    issuer: 'National data science competition',
    date: '',
    kind: 'Participant',
  },
  {
    title: 'Data Slayer 3.0',
    issuer: 'National data analytics competition',
    date: '',
    kind: 'Participant',
  },
  {
    title: 'Data Science Specialist — Accepted',
    issuer: 'Asah led by Dicoding',
    date: 'Aug 2026',
    kind: 'Program',
  },
];

export interface FeaturedProject {
  id: string;
  title: string;
  role: string;
  date: string;
  badge: string;
  metric: { value: string; label: string };
  description: string;
  highlights: string[];
  tech: string[];
  repoUrl: string;
  liveUrl?: string;
  /** true = repo private, tombol jadi "Private repository" */
  isPrivate?: boolean;
  /** 1–3 gambar. FILE: /public/images/projects/... */
  images: string[];
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'sabana-capstone',
    title: 'Sabana Adventure',
    role: 'Asah Capstone A26-CS204 · Jombor, Sleman',
    date: 'Nov 2026 — Present',
    badge: 'Real UMKM partner',
    metric: { value: '719', label: 'Gear units managed in the system' },
    description:
      'Management platform for Sabana Adventure, a real outdoor & camping gear rental shop in Jombor, Sleman, Yogyakarta, built by our 6-person team. Staff manage rentals, stock and daily recaps in one place, follow a live business dashboard, ask an AI assistant, and let AI turn WhatsApp chats into draft rental orders.',
    highlights: [
      'AI extraction: WhatsApp rental chats become structured draft orders for staff to review',
      'Business insight dashboard live from the database: orders, revenue, share of stock rented, daily income vs. expenses',
      'Master stock of 719 gear units by category (tents, carriers, cooking, sleeping), plus an AI assistant for shop admins',
      'Split across sabana-data (Jupyter), sabana-ai (Python) and sabana-web (TypeScript)',
    ],
    tech: ['Python', 'NLP', 'Jupyter', 'TypeScript', 'Inventory Analytics'],
    repoUrl: 'https://github.com/asah-capstone-sabana-adv',
    isPrivate: true,
    images: [
      '/images/projects/sabana-admin.jpg',
      '/images/projects/sabana-dashboard.jpg',
      '/images/projects/sabana-store.jpg',
    ],
  },
  {
    id: 'multimodal-hoax',
    title: 'Multimodal Fake News Detection',
    role: 'Deep Learning · INDONERIS 2025',
    date: 'Dec 2025',
    badge: '2nd Runner-Up · Data Mining',
    metric: { value: '95.72%', label: 'Multimodal accuracy' },
    description:
      'Late-fusion deep learning pipeline that detects Indonesian political misinformation across text, images and audio, using semi-supervised pseudo-labeling to expand scarce labeled data.',
    highlights: [
      'IndoBERT for text, MobileNetV3-Small for images, Wav2Vec2 for audio',
      'Calibrated late-fusion head resolves conflicting modality signals',
      'High-confidence pseudo-labeling grows the training set safely',
      '96% overall accuracy, evaluated with Precision, Recall, F1 and confusion matrix',
    ],
    tech: ['PyTorch', 'IndoBERT', 'MobileNetV3', 'Wav2Vec2', 'Late Fusion'],
    repoUrl: 'https://github.com/Naoupal/multimodal-hoax-detection-Img-Txt',
    images: [
      '/images/projects/hoax-1.jpg',
      '/images/projects/hoax-2.jpg',
      '/images/projects/hoax-3.jpg',
    ],
  },
  {
    id: 'face-anti-spoofing',
    title: 'Face Anti-Spoofing Pipeline',
    role: 'Computer Vision · FindIT UGM (Kaggle)',
    date: 'Apr 2026',
    badge: 'Kaggle Competition',
    metric: { value: '96.76%', label: 'Local validation accuracy' },
    description:
      'Reproducible pipeline that protects face recognition systems from printed photo, replay screen and 3D mask attacks.',
    highlights: [
      'MTCNN face extraction with deterministic center-crop fallback',
      'Multi-Zoom Test Time Augmentation removes train/test scale mismatch',
      'Stratified 5-Fold CV with threshold shifting for class imbalance',
      '0.77257 Kaggle public score on unseen spoofing media',
    ],
    tech: ['PyTorch', 'MTCNN', 'Multi-Zoom TTA', '5-Fold CV'],
    repoUrl: 'https://github.com/Naoupal/face-spoofing-findIT-UGM',
    images: ['/images/projects/spoofing-1.jpg', '/images/projects/spoofing-2.jpg'],
  },
  {
    id: 'ibm-granite',
    title: 'IBM Granite Complaint Analytics',
    role: 'NLP & Analytics',
    date: 'Aug 2025',
    badge: 'Large-scale NLP',
    metric: { value: '3M+', label: 'Complaints processed' },
    description:
      'Classification and LLM summarization over more than 3 million financial consumer complaints to surface policy insights for regulators and institutions.',
    highlights: [
      'Cleaned, normalized and deduplicated 3M+ complaint records',
      'Benchmarked Logistic Regression and Random Forest classifiers',
      'IBM Granite LLM condensed complaint clusters into executive briefs',
      'Found hidden credit card fees as the top recurring driver',
    ],
    tech: ['Python', 'IBM Granite', 'Scikit-learn', 'Tableau'],
    repoUrl: 'https://github.com/Naoupal',
    images: ['/images/projects/granite-1.jpg', '/images/projects/granite-2.jpg'],
  },
  {
    id: 'air-pollution',
    title: 'Jakarta Air Quality Prediction',
    role: 'Machine Learning · Forecasting',
    date: 'Feb 2026',
    badge: 'Multi-source data',
    metric: { value: '6', label: 'Linked data sources' },
    description:
      'Forecasting Jakarta air quality by combining ISPU, NDVI vegetation index, daily weather, population, river quality and national holidays.',
    highlights: [
      'Merged six heterogeneous environmental datasets',
      'Engineered temporal and seasonal features',
      'Compared regression models for ISPU prediction',
      'Visualised pollution drivers for policy discussion',
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Time Series'],
    repoUrl: 'https://github.com/Naoupal/air-polution-prediction-jakarta',
    images: ['/images/projects/air-1.jpg'],
  },
];

/** Kategori untuk filter di "Project Archive" (repo GitHub). */
export type RepoCategory = 'Machine Learning' | 'Data Analytics' | 'Web & Product';

export const REPO_CATEGORY: Record<string, RepoCategory> = {
  'Bike-Sharing-Analytics': 'Data Analytics',
  'palm-oil-trend-pricing': 'Data Analytics',
  'air-polution-prediction-jakarta': 'Machine Learning',
  'Multi-agentAi-complaint-ecommerce': 'Machine Learning',
  'tinygpt-resep-masakan-nusantara': 'Machine Learning',
  'phone-addiction-detection': 'Machine Learning',
  'multimodal-hoax-detection-Img-Txt': 'Machine Learning',
  'Multimodal-HOAX-Detection': 'Machine Learning',
  'drowsiness-detection': 'Machine Learning',
  'face-spoofing-findIT-UGM': 'Machine Learning',
  'landing-page-sakubumi.id': 'Web & Product',
  'Nicky-Frozen-Website': 'Web & Product',
  'Project-Website-kulakan-cepat': 'Web & Product',
  'Project-kulakan-cepat': 'Web & Product',
};

/** Repo yang tidak ditampilkan di archive. */
export const HIDDEN_REPOS = ['Naoupal', 'portofolio-naoupal', 'pelatihan1--mobileAMCC'];
