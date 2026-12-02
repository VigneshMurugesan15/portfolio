export type ProjectCategory = 'All' | 'Full-Stack' | 'Frontend' | 'Backend API' | '3D / WebGL'

export interface Project {
  id: string
  index: string
  title: string
  subtitle: string
  category: Exclude<ProjectCategory, 'All'>
  year: string
  role: string
  client: string
  summary: string
  challenge: string
  solution: string
  stack: string[]
  metrics: { label: string; value: string }[]
  accentColor: string
  visualTheme: 'mesh' | 'grid' | 'orbit' | 'wave' | 'prism'
  liveUrl: string
  repoUrl: string
}

export interface Capability {
  id: string
  tag: string
  title: string
  description: string
  stack: string[]
  span: 'wide' | 'normal'
  metric: string
}

export interface EducationItem {
  period: string
  degree: string
  institution: string
  score: string
  detail: string
}

export interface CertificationItem {
  title: string
  issuer: string
}

export const PROFILE = {
  name: 'Vignesh M',
  monogram: 'VM.',
  role: 'Full Stack Developer',
  tagline: 'Building responsive web apps & reliable backend APIs.',
  location: 'Tamil Nadu, IN',
  timezone: 'Asia/Kolkata',
  availability: 'Open to Software Dev Roles',
  email: 'vigneshtamil40@gmail.com',
  phone: '+91 7397523246',
  bio: 'Highly motivated and enthusiastic Software Development graduate (B.E. ECE, 2025) with hands-on experience building React.js web applications, Node.js REST APIs, and Firebase-backed real-time systems. Passionate about clean UI, scalable backends, and Retrieval-Augmented Generation (RAG).',
  hobbies: ['Photoshop (Poster Design)', 'Cricket'],
  socials: [
    { label: 'GitHub', href: 'https://github.com/VigneshMurugesan15' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vignesh-m-075918263' },
    { label: 'LeetCode (Vigneshm007)', href: 'https://leetcode.com/u/Vigneshm007' },
    { label: 'Email', href: 'mailto:vigneshtamil40@gmail.com' },
  ],
}

export const PROJECTS: Project[] = [
  {
    id: 'chat-application',
    index: '01',
    title: 'Real-Time Chat Application',
    subtitle: 'Full-Stack Socket.io & Cloud Firestore Messaging',
    category: 'Full-Stack',
    year: '2025',
    role: 'Full Stack Developer',
    client: 'Personal Project',
    summary:
      'Full-stack real-time messaging platform with a React 18 + TypeScript + Tailwind CSS v4 client and a Node.js + Express + Socket.io TypeScript server backed by Firebase Auth and Cloud Firestore.',
    challenge:
      'Coordinating low-latency bidirectional room messaging over WebSockets while verifying client identity securely on the backend and persisting rooms, users, and message history.',
    solution:
      'Built a decoupled client/server architecture using Socket.io for instant room events, Firebase Web SDK + Firebase Admin ID token verification for auth, and Cloud Firestore for users, rooms, and messages.',
    stack: [
      'React 18',
      'TypeScript',
      'Vite',
      'React Router',
      'Tailwind CSS v4',
      'Socket.io',
      'Node.js',
      'Express',
      'Firebase Auth',
      'Firebase Admin',
      'Cloud Firestore',
    ],
    metrics: [
      { label: 'Transport', value: 'Socket.io' },
      { label: 'Auth', value: 'FB Admin' },
      { label: 'Database', value: 'Firestore' },
    ],
    accentColor: '#d4ff00',
    visualTheme: 'wave',
    liveUrl: 'https://github.com/VigneshMurugesan15',
    repoUrl: 'https://github.com/VigneshMurugesan15',
  },
  {
    id: 'subscription-tracker-api',
    index: '02',
    title: 'Subscription Tracker API',
    subtitle: 'SQLite + Express REST Service & Vanilla Dark UI',
    category: 'Backend API',
    year: "Jan'25 – Feb'25",
    role: 'Full Stack / Backend Developer',
    client: 'Personal Project',
    summary:
      'Full-stack subscription tracker powered by Node.js, Express, Zod schema validation, and SQLite (better-sqlite3 with WAL mode), paired with a custom dark-theme Vanilla HTML5/CSS3/ES6+ SPA.',
    challenge:
      'Delivering fast, reliable relational persistence and strict request validation without heavy external database overhead, while keeping auth stateless and test-covered.',
    solution:
      'Implemented JWT Bearer authentication with bcryptjs (12 salt rounds), Zod validation, SQLite WAL-mode storage via better-sqlite3, a zero-dependency Node http/assert integration test suite, and a custom CLI DB viewer.',
    stack: [
      'Node.js',
      'Express',
      'SQLite (WAL)',
      'better-sqlite3',
      'Zod',
      'JWT',
      'bcryptjs',
      'HTML5 / CSS3',
      'Vanilla JS',
    ],
    metrics: [
      { label: 'Database', value: 'SQLite WAL' },
      { label: 'Validation', value: 'Zod' },
      { label: 'Security', value: 'JWT + bcrypt' },
    ],
    accentColor: '#38bdf8',
    visualTheme: 'grid',
    liveUrl: 'https://github.com/VigneshMurugesan15',
    repoUrl: 'https://github.com/VigneshMurugesan15',
  },
  {
    id: 'custom-pc-build',
    index: '03',
    title: 'Custom PC Build Website',
    subtitle: 'Interactive PC Configurator & Compatibility SPA',
    category: 'Frontend',
    year: "Oct'24 – Nov'24",
    role: 'Frontend Developer',
    client: 'Personal Project',
    summary:
      'Dynamic single-page application built with React.js enabling users to configure custom PC builds with real-time pricing and automated component compatibility checks.',
    challenge:
      'Helping users select compatible CPUs, motherboards, RAM, and GPUs without guesswork while updating total build pricing dynamically.',
    solution:
      'Built a modular React.js SPA with real-time pricing state, component compatibility validation logic, Google Firebase Authentication, and responsive Bootstrap + CSS3 styling.',
    stack: ['React.js', 'JavaScript', 'Firebase Auth', 'Bootstrap', 'HTML5', 'CSS3'],
    metrics: [
      { label: 'Pricing', value: 'Live Calc' },
      { label: 'Validation', value: 'Part Match' },
      { label: 'Auth', value: 'Google FB' },
    ],
    accentColor: '#fb7185',
    visualTheme: 'mesh',
    liveUrl: 'https://github.com/VigneshMurugesan15',
    repoUrl: 'https://github.com/VigneshMurugesan15',
  },
  {
    id: 'ferrari-f40-3d',
    index: '04',
    title: 'Ferrari F40 3D Showcase',
    subtitle: 'Interactive WebGL Studio & HDR Post-Processing',
    category: '3D / WebGL',
    year: '2025',
    role: '3D Frontend Developer',
    client: 'Personal Project',
    summary:
      'Zero-framework interactive 3D automotive showcase built with TypeScript, Vite, Vanilla HTML5/CSS3, and Three.js featuring GLTF 2.0 model rendering, clearcoat PBR paint switching, procedural HDR studio lighting, and viewport-synced HUD overlays.',
    challenge:
      'Achieving photorealistic automotive clearcoat reflections, Lexan headlight transparency, and crisp 360° hotspot camera transitions in the browser without heavy UI framework overhead.',
    solution:
      'Built a strict TypeScript Three.js pipeline with GLTFLoader, MeshPhysicalMaterial (Rosso Corsa, Bianco Fuji, Grigio Titanio, Nero Daytona), PMREMGenerator softbox/Midnight Garage HDR environments, procedural canvas contact shadows, and an EffectComposer + UnrealBloomPass + ACESFilmicToneMapping pipeline.',
    stack: [
      'TypeScript',
      'Three.js',
      'WebGL',
      'GLTF 2.0',
      'UnrealBloomPass',
      'PMREMGenerator',
      'OrbitControls',
      'Vite',
      'HTML5 / CSS3',
    ],
    metrics: [
      { label: 'Engine', value: 'Three.js' },
      { label: 'Tone Map', value: 'ACES Filmic' },
      { label: 'Framework', value: 'Zero UI Lib' },
    ],
    accentColor: '#ef4444',
    visualTheme: 'prism',
    liveUrl: 'https://ferrari-f40-3d.vercel.app/',
    repoUrl: 'https://github.com/VigneshMurugesan15',
  },
]

export const CAPABILITIES: Capability[] = [
  {
    id: 'frontend',
    tag: '01 / WEB TECHNOLOGIES',
    title: 'Frontend Development',
    description:
      'Building responsive single-page applications, interactive configurators, and clean user interfaces with modern component architecture.',
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    span: 'wide',
    metric: 'HackerRank Certified',
  },
  {
    id: 'backend',
    tag: '02 / SERVER & APIS',
    title: 'Backend & REST APIs',
    description:
      'Designing secure RESTful endpoints with JWT authentication, custom request validation, automated email workflows, and clean CRUD logic.',
    stack: ['Node.js', 'Express', 'JWT', 'Nodemailer', 'Python'],
    span: 'normal',
    metric: 'REST & Auth',
  },
  {
    id: 'databases',
    tag: '03 / DATA & CLOUD',
    title: 'Databases & Firebase',
    description:
      'Structuring relational and document data models alongside real-time cloud authentication and live data synchronization.',
    stack: ['MySQL', 'MongoDB', 'Firebase Auth', 'Firestore / RTDB'],
    span: 'normal',
    metric: 'SQL + NoSQL',
  },
  {
    id: 'ai',
    tag: '04 / EMERGING TECH & DESIGN',
    title: 'Generative AI & Visual Craft',
    description:
      'Exploring Retrieval-Augmented Generation (RAG) architectures and Generative AI fundamentals, paired with poster design in Photoshop.',
    stack: ['RAG', 'Generative AI', 'Python', 'Photoshop'],
    span: 'wide',
    metric: 'Microsoft GenAI',
  },
]

export const EDUCATION: EducationItem[] = [
  {
    period: '2021 — 2025',
    degree: 'B.E. Electronics & Communication Engineering',
    institution: 'Karpagam College Of Engineering',
    score: 'CGPA: 7.9 / 10',
    detail: 'Focused on software engineering, web technologies, and full-stack project development.',
  },
  {
    period: '2020 — 2021',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Sri Shanmuka Matriculation Higher Secondary School',
    score: '87%',
    detail: 'Completed higher secondary education with strong analytical and mathematics foundation.',
  },
  {
    period: '2018 — 2019',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Devi Matriculation Higher Secondary School',
    score: '85%',
    detail: 'Completed foundational schooling with distinction.',
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Introduction to Front-End Development', issuer: 'Coursera' },
  { title: 'Fundamentals of Generative AI', issuer: 'Microsoft' },
  { title: 'JavaScript (Basics)', issuer: 'HackerRank' },
  { title: 'React (Basics)', issuer: 'HackerRank' },
]
