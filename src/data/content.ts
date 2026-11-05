/**
 * All copy lives here. Nothing in the components is hardcoded, so replacing
 * placeholder text with real content is a single-file job.
 */

export const identity = {
  name: 'Rayhan Aditya',
  roles: ['CS student', 'Game + AI tinkerer', 'Interface craft'],
  status: 'Open to internships — 2026',
  location: 'Malang, ID',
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
  cover: { label: string; caption: string; duo: [string, string] }
  note: string
  metrics: { value: string; label: string }[]
} = {
  line1: 'Designing',
  line2: 'playable',
  line3: 'things',
  cover: { label: 'Cover', caption: 'Playable interfaces, 2026', duo: ['#ff6a2b', '#2450e6'] },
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
  duo: [string, string]
  /** Leave empty until a real case study exists: an empty href renders a plain row. */
  href: string
}

export const projects: Project[] = [
  {
    index: '01',
    title: 'Lorem Racer',
    kind: 'Game · WebGL',
    year: '2026',
    blurb: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt labore et dolore magna.',
    stack: ['TypeScript', 'Three.js', 'WASM'],
    duo: ['#ff6a2b', '#7a1f04'],
    href: '',
  },
  {
    index: '02',
    title: 'Ipsum Atlas',
    kind: 'Data viz · Web',
    year: '2025',
    blurb: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi aliquip.',
    stack: ['React', 'D3', 'MapLibre'],
    duo: ['#2450e6', '#0b1a5c'],
    href: '',
  },
  {
    index: '03',
    title: 'Dolor Forge',
    kind: 'AI tool · Desktop',
    year: '2025',
    blurb: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
    stack: ['Python', 'Torch', 'Electron'],
    duo: ['#12b981', '#053b2b'],
    href: '',
  },
  {
    index: '04',
    title: 'Amet Engine',
    kind: 'Game engine · C++',
    year: '2024',
    blurb: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',
    stack: ['C++', 'Vulkan', 'Lua'],
    duo: ['#f3f3f5', '#5c5c66'],
    href: '',
  },
  {
    index: '05',
    title: 'Consectetur Lab',
    kind: 'Experiment · Shader',
    year: '2024',
    blurb: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua venietur.',
    stack: ['GLSL', 'TouchDesigner'],
    duo: ['#ff2d95', '#4d0026'],
    href: '',
  },
  {
    index: '06',
    title: 'Elit Systems',
    kind: 'Product · Web app',
    year: '2023',
    blurb: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
    stack: ['Next.js', 'tRPC', 'Postgres'],
    duo: ['#ffb020', '#6b3a00'],
    href: '',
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
  },
  {
    period: 'Aug 2026',
    role: 'IT Essentials 8, Cisco Networking Academy',
    note: 'Completed through the NetAcad class hosted by Universitas Negeri Malang.',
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
