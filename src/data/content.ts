/**
 * All copy lives here. Nothing in the components is hardcoded, so replacing
 * placeholder text with real content is a single-file job.
 */

export const identity = {
  name: 'Rayhan Aditya',
  roles: ['CS student', 'Game + AI tinkerer', 'Interface craft'],
  status: 'Open to internships — 2026',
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
    src: '/cover-437.jpg',
    srcSet: '/cover-437.jpg 437w, /cover-874.jpg 874w',
    sizes: '(min-width: 1440px) 437px, calc((100vw - 64px) / 3)',
    width: 437,
    height: 583,
  },
  note: 'Computer Science student at Universitas Negeri Malang, fifth semester. I build interfaces and small games, and I like the parts where the two meet.',
  metrics: [
    { value: '05', label: 'Semester · S1 TI' },
    { value: '01', label: 'IT Essentials 8 · Cisco' },
  ],
}

export const ticker = ['Games', 'Realtime graphics', 'Interfaces', 'AI tooling', 'Motion', 'Systems', 'Play']

export interface Project {
  index: string
  title: string
  kind: string
  year: string
  blurb: string
  stack: string[]
  /** Hue the preview card mats the screenshot with. */
  accent: string
  /** Product shot served from /work/<slug>-640.jpg and -1280.jpg at 16/10. */
  still: { slug: string; alt: string }
  /** Leave empty until a real case study exists: an empty href renders a plain row. */
  href: string
}

export const projects: Project[] = [
  {
    index: '01',
    title: 'StudyRoom',
    kind: 'Realtime · Web app',
    year: '2026',
    blurb:
      'Study rooms joined by a six-character code: one server-owned Pomodoro timer, presence that survives a refresh, and a YouTube feed that stays in step on every screen.',
    stack: ['TypeScript', 'Socket.IO', 'React'],
    accent: '#2450e6',
    still: {
      slug: 'studyroom',
      alt: 'StudyRoom lobby with create-room and join-room panels beside a preview of a live room',
    },
    href: 'https://github.com/RayDitya12/Study-Room',
  },
  {
    index: '02',
    title: 'ConsistencyMaxxing',
    kind: 'PWA · Local-first',
    year: '2026',
    blurb:
      'A consistency log that never leaves your phone until you say so: one photo as proof per plan, IndexedDB and OPFS under the hood, everything exportable as a .cmx.zip.',
    stack: ['TypeScript', 'Dexie', 'Vite PWA'],
    accent: '#ff6a2b',
    still: {
      slug: 'consistencymaxxing',
      alt: 'ConsistencyMaxxing today screen showing a workout plan with reps, weight and set targets',
    },
    href: 'https://github.com/RayDitya12/ConsistencyMaxxing',
  },
  {
    index: '03',
    title: 'Sniper Duel',
    kind: 'Game · WebGL',
    year: '2026',
    blurb:
      'A 1v1 hitscan sniper duel in the browser — air-strafing, cancelable slides, and a deterministic simulation so the same match replays identically.',
    stack: ['TypeScript', 'Three.js', 'WebSocket'],
    accent: '#5c5c66',
    still: {
      slug: 'sniper-duel',
      alt: 'Sniper Duel arena seen from first person, with a HUD reading out ammo, health and tick rate',
    },
    href: '',
  },
  {
    index: '04',
    title: 'Terumbu Kita',
    kind: 'Mobile · Gamification',
    year: '2026',
    blurb:
      'A reef-recovery app built on the Octalysis framework to pull people off single-use plastic, with coral drawn by CustomPainter and animated in fragment shaders.',
    stack: ['Dart', 'Flutter', 'GLSL'],
    accent: '#12b981',
    still: {
      slug: 'terumbu-kita',
      alt: 'Four Terumbu Kita phone screens: reef home, daily missions, community and measured impact',
    },
    href: 'https://github.com/RayDitya12/terumbu-kita',
  },
  {
    index: '05',
    title: 'Pelacak Bocor',
    kind: 'Security · Python',
    year: '2026',
    blurb:
      'A fingerprint per recipient, baked into a document image without changing how it looks, so a leaked copy of teaching material traces back to one receiver.',
    stack: ['Python', 'NumPy', 'Flask'],
    accent: '#ff2d95',
    still: {
      slug: 'pelacak-bocor',
      alt: 'Pelacak Bocor web form issuing watermarked material for a list of recipients',
    },
    href: 'https://github.com/RayDitya12/pelacak-bocor',
  },
  {
    index: '06',
    title: 'ChurnNBurn',
    kind: 'Game · Browser',
    year: '2026',
    blurb:
      'Satire on engagement loops: decision cards played over a living pixel-art diorama. Sixty-three thousand headless runs to tune the burn-out curve.',
    stack: ['JavaScript', 'Canvas', 'Node'],
    accent: '#ffb020',
    still: {
      slug: 'churnnburn',
      alt: 'ChurnNBurn title screen lit over a pixel-art office block at night, with start and credits buttons',
    },
    href: '',
  },
  {
    index: '07',
    title: 'ResumeLens',
    kind: 'AI tool · Web app',
    year: '2026',
    blurb:
      'A resume scored against a job description by deterministic keyword, bullet and structure checks first, with optional model suggestions on top. English and Indonesian.',
    stack: ['Next.js', 'Gemini API', 'Tailwind'],
    accent: '#8b5cf6',
    still: {
      slug: 'resumelens',
      alt: 'ResumeLens job description step prefilled with a sample resume and a backend engineer vacancy',
    },
    href: '',
  },
  {
    index: '08',
    title: 'Locker Station',
    kind: 'Product · Simulation',
    year: '2026',
    blurb:
      'A smart parcel-locker network simulated entirely in the browser — demand models, slot sizing, payback — built to argue a concept for an innovation course.',
    stack: ['React', 'Zustand', 'Vite'],
    accent: '#eab308',
    still: {
      slug: 'locker-station',
      alt: 'Smart Locker Tool Station landing page beside a grid of locker occupancy per floor',
    },
    href: 'https://github.com/RayDitya12/smart-locker-tool-station',
  },
]

export const about = {
  paragraphs: [
    'I study Computer Science at Universitas Negeri Malang and I am in my fifth semester. Most of what I know I built on top of the coursework: interfaces that react to you, small games, and experiments with AI.',
    'I have not done an internship yet, so I am looking for one — a team where I can ship real things and be told my work is not good enough. In the meantime I keep the reps in: prototypes first, then polish.',
  ],
  facts: [
    { k: 'Studying', v: 'S1 Teknik Informatika, UM' },
    { k: 'Semester', v: '05' },
    { k: 'Certified', v: 'Cisco IT Essentials 8' },
    { k: 'Stack', v: 'TS · React · C++ · Python' },
  ],
}

export const skills = [
  { group: 'Engineering', items: ['TypeScript', 'React', 'Node', 'C++', 'Python', 'WebGL / GLSL', 'WASM'] },
  { group: 'Design & Motion', items: ['Figma', 'Prototyping', 'Interaction design', 'Framer', 'GSAP'] },
  { group: 'AI & Systems', items: ['PyTorch', 'RAG pipelines', 'Agents', 'Vector search', 'Evaluation'] },
]

export const experience = [
  {
    period: 'Semester 05',
    role: 'S1 Teknik Informatika, Universitas Negeri Malang',
    note: 'Bachelor of Computer Science, mid-degree.',
    href: '',
  },
  {
    period: 'Aug 2026',
    role: 'IT Essentials 8, Cisco Networking Academy',
    note: 'Completed through the NetAcad class hosted by Universitas Negeri Malang.',
    href: 'https://www.credly.com/badges/47113bba-baad-4ac3-886a-3d94cf60d8da',
  },
]

export const contact = {
  headline: 'Let’s build something playable',
  lines: ['Open to internships — Malang or remote.'],
  socials: [
    { label: 'GitHub', href: 'https://github.com/RayDitya12', handle: '@RayDitya12' },
    { label: 'Email', href: 'mailto:rayhann.dev@gmail.com', handle: 'rayhann.dev@gmail.com' },
  ],
}
