/**
 * All copy lives here. Nothing in the components is hardcoded, so replacing
 * placeholder text with real content is a single-file job.
 */

import { asset } from '../lib/asset'

export const identity = {
  name: 'Rayhan Aditya',
  roles: ['CS student', 'Game + AI tinkerer', 'Interface craft'],
  status: 'Open to internships — 2027',
  location: 'Malang, ID',
  timezone: 'Asia/Jakarta',
  email: 'rayhann.dev@gmail.com',
}

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const intro: {
  line1: string
  line2: string
  line3: string
  cover: {
    label: string
    caption: string
    alt: string
    src: string
    srcSet: string
    sizes: string
    width: number
    height: number
  }
  note: string
  metrics: { value: string; label: string }[]
} = {
  line1: 'Designing',
  line2: 'playable',
  line3: 'things',
  cover: {
    label: 'Cover',
    caption: 'Rayhan Aditya',
    alt: 'Rayhan Aditya in an open white shirt, turned away from the camera',
    src: asset('/cover-437.jpg'),
    srcSet: `${asset('/cover-437.jpg')} 437w, ${asset('/cover-874.jpg')} 874w`,
    sizes: '(min-width: 1440px) 437px, calc((100vw - 64px) / 3)',
    width: 437,
    height: 583,
  },
  note: 'Computer Science student at Universitas Negeri Malang, sixth semester. I build interfaces and small games, and I like the parts where the two meet.',
  metrics: [
    { value: '06', label: 'Semester · S1 TI' },
    { value: '02', label: 'Certificates · Cisco + IBLU' },
    { value: '04', label: 'HKI · Kemenkumham RI' },
  ],
}

export const ticker = ['Web apps', 'Games', 'Animated explainers', 'AI tools', 'Realtime systems', 'Study tools']

export interface Project {
  index: string
  title: string
  kind: string
  year: string
  blurb: string
  stack: string[]
  /** Product shot served from /work/<slug>-640.jpg and -1280.jpg at 16/10. */
  still: { slug: string; alt: string }
  /** Leave empty until a real case study exists: an empty href renders a plain row. */
  href: string
}

export const projects: Project[] = [
  {
    index: '01',
    title: 'Numora',
    kind: 'Education · Team production',
    year: '2026',
    blurb:
      'A semester as QA and code contributor on a live math-learning platform: eleven tracked findings, then fixes for most of them — seventeen commits across a Next.js and NestJS monorepo.',
    stack: ['Next.js', 'NestJS', 'PostgreSQL'],
    still: {
      slug: 'numora',
      alt: 'Numora owl companion drawn from tangram shapes on a purple field',
    },
    href: 'https://hellonumora.com',
  },
  {
    index: '02',
    title: 'Manim Made Simple',
    kind: 'Desktop app · Python',
    year: '2026',
    blurb:
      'An offline desktop app that renders Manim-style animated text videos from a form: pick a style, press Generate, download. Ships its own Python, Manim and FFmpeg; interface in English and Indonesian.',
    stack: ['Python', 'Manim', 'Electron'],
    still: {
      slug: 'manim-made-simple',
      alt: 'Manim Made Simple title card with the Mms mark and the tagline Animated text videos, no coding needed',
    },
    href: 'https://github.com/RayDitya12/manim-made-simple',
  },
  {
    index: '03',
    title: 'StudyRoom',
    kind: 'Realtime · Web app',
    year: '2026',
    blurb:
      'Study rooms joined by a six-character code: one server-owned Pomodoro timer, presence that survives a refresh, and a YouTube feed that stays in step on every screen.',
    stack: ['TypeScript', 'Socket.IO', 'React'],
    still: {
      slug: 'studyroom',
      alt: 'StudyRoom lobby with create-room and join-room panels beside a preview of a live room',
    },
    href: 'https://github.com/RayDitya12/Study-Room',
  },
  {
    index: '04',
    title: 'ConsistencyMaxxing',
    kind: 'PWA · Local-first',
    year: '2026',
    blurb:
      'A consistency log that never leaves your phone until you say so: one photo as proof per plan, IndexedDB and OPFS under the hood, everything exportable as a .cmx.zip.',
    stack: ['TypeScript', 'Dexie', 'Vite PWA'],
    still: {
      slug: 'consistencymaxxing',
      alt: 'ConsistencyMaxxing today screen showing a workout plan with reps, weight and set targets',
    },
    href: 'https://github.com/RayDitya12/ConsistencyMaxxing',
  },
  {
    index: '05',
    title: 'Terumbu Kita',
    kind: 'Mobile · Gamification',
    year: '2026',
    blurb:
      'A reef-recovery app built on the Octalysis framework to pull people off single-use plastic, with coral drawn by CustomPainter and animated in fragment shaders.',
    stack: ['Dart', 'Flutter', 'GLSL'],
    still: {
      slug: 'terumbu-kita',
      alt: 'Four Terumbu Kita phone screens: reef home, daily missions, community and measured impact',
    },
    href: 'https://github.com/RayDitya12/terumbu-kita',
  },
  {
    index: '06',
    title: 'Pelacak Bocor',
    kind: 'Security · Python',
    year: '2026',
    blurb:
      'A fingerprint per recipient, baked into a document image without changing how it looks, so a leaked copy of teaching material traces back to one receiver.',
    stack: ['Python', 'NumPy', 'Flask'],
    still: {
      slug: 'pelacak-bocor',
      alt: 'Pelacak Bocor web form issuing watermarked material for a list of recipients',
    },
    href: 'https://github.com/RayDitya12/pelacak-bocor',
  },
  {
    index: '07',
    title: 'ChurnNBurn',
    kind: 'Game · Browser',
    year: '2026',
    blurb:
      'Satire on engagement loops: decision cards played over a living pixel-art diorama. Sixty-three thousand headless runs to tune the burn-out curve.',
    stack: ['JavaScript', 'Canvas', 'Node'],
    still: {
      slug: 'churnnburn',
      alt: 'ChurnNBurn title screen lit over a pixel-art office block at night, with start and credits buttons',
    },
    href: '',
  },
  {
    index: '08',
    title: 'ResumeLens',
    kind: 'AI tool · Web app',
    year: '2026',
    blurb:
      'A resume scored against a job description by deterministic keyword, bullet and structure checks first, with optional model suggestions on top. English and Indonesian.',
    stack: ['Next.js', 'Gemini API', 'Tailwind'],
    still: {
      slug: 'resumelens',
      alt: 'ResumeLens job description step prefilled with a sample resume and a backend engineer vacancy',
    },
    href: '',
  },

]

export const about = {
  paragraphs: [
    'I study Computer Science at Universitas Negeri Malang and I am in my sixth semester. Most of what I know I built on top of the coursework: interfaces that react to you, small games, and experiments with AI. One of those experiments — an invisible watermark that traces a leaked document back to one receiver — placed third in the cryptography track of CAPSTONE 2026, a student project competition at my department, and four of my works are registered copyrights.',
    'I have not done an internship yet, so I am looking for one — a team where I can ship real things and be told my work is not good enough. In the meantime I keep the reps in: prototypes first, then polish. The closest I have come: a semester as QA and code contributor on a live math-learning platform, where I filed eleven bug reports and then shipped fixes for most of them.',
  ],
  facts: [
    { k: 'Studying', v: 'S1 Teknik Informatika, UM' },
    { k: 'Semester', v: '06' },
    { k: 'Award', v: 'CAPSTONE 2026 · 3rd place' },
    { k: 'Certified', v: 'Cisco IT Essentials 8 · IBLU Data Analyst' },
    { k: 'Stack', v: 'TS · React · Node · Python · SQL' },
  ],
}

export const skills = [
  { group: 'Engineering', items: ['TypeScript', 'React', 'Next.js', 'Node', 'NestJS', 'Python'] },
  { group: 'Backend & Data', items: ['SQL', 'PostgreSQL', 'Drizzle', 'WebSocket', 'Flask'] },
  { group: 'Graphics & Motion', items: ['Flutter / Dart', 'GLSL', 'Three.js', 'Manim'] },
]

export const experience = [
  {
    period: 'Semester 06',
    role: 'S1 Teknik Informatika, Universitas Negeri Malang',
    note: 'Bachelor of Computer Science, 117 SKS done, IPK 3.80.',
    href: '',
  },
  {
    period: 'Oct–Nov 2026',
    role: 'QA & Contributor — Numora',
    note: 'Manual QA and 17 commits on a live Next.js/NestJS math platform (hellonumora.com): eleven tracked findings, then fixes for most of them.',
    href: 'https://github.com/ayiinee/Numora',
  },
  {
    period: 'Nov 2026',
    role: '3rd Winner — CAPSTONE 2026',
    note: 'Pelacak Bocor placed third in the cryptography & data security track of the department’s student project competition.',
    href: asset('/certificates/capstone-2026-3rd-winner.pdf'),
  },
  {
    period: 'Jun–Aug 2026',
    role: 'KKN group leader — Desa Kidangbang',
    note: 'Led 29 students over seven weeks; three of the outputs are registered copyrights.',
    href: '',
  },
  {
    period: 'Aug 2026',
    role: 'IT Essentials 8, Cisco Networking Academy',
    note: 'Completed through the NetAcad class hosted by Universitas Negeri Malang.',
    href: 'https://www.credly.com/badges/47113bba-baad-4ac3-886a-3d94cf60d8da',
  },
  {
    period: 'Jul 2025',
    role: 'Certified Data Analyst — IBLU Academy',
    note: 'Microsoft Excel competency assessment, scored 877 against a 700 pass mark; four of six competencies at 100%.',
    href: asset('/certificates/iblu-certified-data-analyst.pdf'),
  },
  {
    period: '2025–2026',
    role: 'Four HKI certificates — DGIP Kemenkumham RI',
    note: 'An ordering system, a poster, and video works registered as copyrights — registration numbers 000892602, 001403519, 001405459, 001405523.',
    href: '',
  },
]

export const contact = {
  headline: 'Let’s build something playable',
  lines: ['Open to internships — Malang or remote.'],
  socials: [
    { label: 'GitHub', href: 'https://github.com/RayDitya12', handle: '@RayDitya12' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rayhan-aditya-d3v/', handle: '/in/rayhan-aditya-d3v' },
    { label: 'Instagram', href: 'https://www.instagram.com/ryzzhan12', handle: '@ryzzhan12' },
  ],
}
