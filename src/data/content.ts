/**
 * All copy lives here, in two languages. Nothing in the components is
 * hardcoded, so wording changes are a single-file job: the resolved shape is
 * identical to what each section used before, language is picked per user.
 */

import { asset } from '../lib/asset'

export type Lang = 'en' | 'id'

const shared = {
  name: 'Rayhan Aditya',
  timezone: 'Asia/Jakarta',
  location: 'Malang, ID',
  email: 'rayhann.dev@gmail.com',
  cover: {
    src: asset('/cover-437.jpg'),
    srcSet: `${asset('/cover-437.jpg')} 437w, ${asset('/cover-874.jpg')} 874w`,
    sizes: '(min-width: 1440px) 437px, calc((100vw - 64px) / 3)',
    width: 437,
    height: 583,
  },
}

interface Texts {
  roles: [string, string, string]
  status: string
  header: { sections: string; openMenu: string; closeMenu: string; switchLang: string; themeLight: string; themeDark: string }
  nav: { label: string; href: string }[]
  intro: {
    section: string
    accent: 'line2' | 'line3'
    line1: string
    line2: string
    line3: string
    coverLabel: string
    coverAlt: string
    note: string
    metrics: { value: string; label: string }[]
    scroll: string
  }
  ticker: string[]
  work: {
    section: string
    headingPre: string
    headingSoft: string
    some: string
    privateBadge: string
    openNewTab: string
  }
  projects: {
    kind: string
    blurb: string
    alt: string
  }[]
  about: {
    section: string
    headingPre: string
    headingAccent: string
    headingRest: string
    paragraphs: [string, string]
    facts: { k: string; v: string }[]
    timeline: string
  }
  skills: {
    section: string
    headingPre: string
    headingSoft: string
    groups: string[]
  }
  experience: { period: string; role: string; note: string }[]
  contact: {
    section: string
    headline: string
    lines: string[]
  }
}

const en: Texts = {
  roles: ['CS student', 'Game + AI tinkerer', 'Interface Builder'],
  status: 'Open to internships — 2027',
  header: {
    sections: 'Sections',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchLang: 'Switch to Bahasa Indonesia',
    themeLight: 'Switch to light theme',
    themeDark: 'Switch to dark theme',
  },
  nav: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ],
  intro: {
    section: 'Intro',
    line1: 'Designing',
    line2: 'playable',
    line3: 'things',
    accent: 'line2',
    coverLabel: 'Cover',
    coverAlt: 'Rayhan Aditya in an open white shirt, turned away from the camera',
    note: 'Computer Science student at Universitas Negeri Malang, sixth semester. I build interfaces and small games, and I like the parts where the two meet.',
    metrics: [
      { value: '06', label: 'Semester · S1 TI' },
      { value: '02', label: 'Certificates · Cisco + IBLU' },
      { value: '04', label: 'Copyrights · Kemenkumham RI' },
    ],
    scroll: 'Scroll',
  },
  ticker: ['Web apps', 'Games', 'Mobile apps', 'AI tools', 'Realtime systems', 'Study tools'],
  work: {
    section: 'Selected work',
    headingPre: 'Things I built, ',
    headingSoft: 'mostly at night',
    some: 'Some of my work',
    privateBadge: 'private',
    openNewTab: 'opens in a new tab',
  },
  projects: [
    {
      kind: 'Education · Team production',
      blurb:
        'A semester as a QA tester and code contributor on a live math-learning platform: eleven findings logged, then fixes for most of them — seventeen commits to a Next.js and NestJS monorepo.',
      alt: 'Numora owl companion drawn from tangram shapes on a purple field',
    },
    {
      kind: 'Desktop app · Python',
      blurb:
        'An offline desktop app that renders Manim-style animated text videos through a simple form: pick a style, hit Generate, download. Bundles Python, Manim and FFmpeg; interface in English and Indonesian.',
      alt: 'Manim Made Simple title card with the Mms mark and the tagline Animated text videos, no coding needed',
    },
    {
      kind: 'Realtime · Web app',
      blurb:
        'Study rooms joined by a six-character code: one server-owned Pomodoro timer, presence that survives a refresh, and YouTube playback that stays in sync on every screen.',
      alt: 'StudyRoom lobby with create-room and join-room panels beside a preview of a live room',
    },
    {
      kind: 'PWA · Local-first',
      blurb:
        'A consistency log that never leaves your phone until you say so: one photo as proof per plan, IndexedDB and OPFS under the hood, everything exportable as a .cmx.zip.',
      alt: 'ConsistencyMaxxing today screen showing a workout plan with reps, weight and set targets',
    },
    {
      kind: 'Mobile · Gamification',
      blurb:
        'A reef-recovery app built on the Octalysis framework to nudge people away from single-use plastic, with coral drawn by CustomPainter and animated in fragment shaders.',
      alt: 'Four Terumbu Kita phone screens: reef home, daily missions, community and measured impact',
    },
    {
      kind: 'Security · Python',
      blurb:
        'A fingerprint per recipient, baked into a document image without changing how it looks, so a leaked copy of teaching material traces back to the recipient it was sent to.',
      alt: 'Pelacak Bocor web form issuing watermarked material for a list of recipients',
    },
    {
      kind: 'Game · Browser',
      blurb:
        'A satire of engagement loops: decision cards played over a living pixel-art diorama. 63,000 headless runs to tune the burnout curve.',
      alt: 'ChurnNBurn title screen lit over a pixel-art office block at night, with start and credits buttons',
    },
    {
      kind: 'AI tool · Web app',
      blurb:
        'A resume scored against a job description by deterministic keyword, bullet and structure checks first, with optional model suggestions on top. English and Indonesian.',
      alt: 'ResumeLens job description step prefilled with a sample resume and a backend engineer vacancy',
    },
  ],
  about: {
    section: 'About',
    headingPre: 'I make software that ',
    headingAccent: 'feels',
    headingRest: ' like something, not just does something.',
    paragraphs: [
      'I study Computer Science at Universitas Negeri Malang and I am in my sixth semester. Most of what I know I built on top of the coursework: interfaces that react to you, small games, and experiments with AI. One of those experiments — an invisible watermark that traces a leaked document back to one receiver — placed third in the cryptography and data security track of CAPSTONE 2026, a student project competition at my department, and four of my works are registered copyrights.',
      'I have not done an internship yet, so I am looking for one — a team where I can ship real things and be told my work is not good enough. In the meantime I keep the reps in: prototypes first, then polish. The closest I have come: a semester as QA and code contributor on a live math-learning platform, where I filed eleven bug reports and then shipped fixes for most of them.',
    ],
    facts: [
      { k: 'Studying', v: 'S1 Teknik Informatika, UM' },
      { k: 'Semester', v: '06' },
      { k: 'Award', v: 'CAPSTONE 2026 · 3rd place' },
      { k: 'Certified', v: 'Cisco IT Essentials 8 · IBLU Data Analyst' },
      { k: 'Stack', v: 'TS · React · Node · Python · SQL' },
    ],
    timeline: 'Timeline',
  },
  skills: {
    section: 'Skills',
    headingPre: 'A toolkit, ',
    headingSoft: 'sorted by what it is for',
    groups: ['Engineering', 'Backend & Data', 'Graphics & Motion'],
  },
  experience: [
    {
      period: 'Semester 06',
      role: 'B.Sc. Computer Science, Universitas Negeri Malang',
      note: '117 SKS completed, GPA 3.80.',
    },
    {
      period: 'Oct–Nov 2026',
      role: 'QA & Contributor — Numora',
      note: 'Manual QA and 17 commits on a live Next.js/NestJS math platform (hellonumora.com): eleven findings logged, then fixes for most of them.',
    },
    {
      period: 'Nov 2026',
      role: 'Third Place — CAPSTONE 2026',
      note: 'Pelacak Bocor placed third in the cryptography & data security track of the department’s student project competition.',
    },
    {
      period: 'Jun–Aug 2026',
      role: 'KKN group leader — Desa Kidangbang',
      note: 'Led 29 students over seven weeks; three of the outputs are registered copyrights.',
    },
    {
      period: 'Aug 2026',
      role: 'IT Essentials 8, Cisco Networking Academy',
      note: 'Completed through the NetAcad class hosted by Universitas Negeri Malang.',
    },
    {
      period: 'Jul 2025',
      role: 'Certified Data Analyst — IBLU Academy',
      note: 'Microsoft Excel competency assessment, scored 877 against a 700 pass mark; four of six competencies at 100%.',
    },
    {
      period: '2025–2026',
      role: 'Four copyright registrations — DGIP Kemenkumham RI',
      note: 'An ordering system, a poster, and video works registered as copyrights — registration numbers 000892602, 001403519, 001405459, 001405523.',
    },
  ],
  contact: {
    section: 'Contact',
    headline: 'Let’s build something playable',
    lines: ['Open to internships — Malang or remote.'],
  },
}

const id: Texts = {
  roles: ['Mahasiswa Informatika', 'Pengembang Game & AI', 'Pengembang Antarmuka'],
  status: 'Terbuka untuk magang — 2027',
  header: {
    sections: 'Bagian',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    switchLang: 'Ganti ke bahasa Inggris',
    themeLight: 'Ganti ke tema terang',
    themeDark: 'Ganti ke tema gelap',
  },
  nav: [
    { label: 'Karya', href: '#work' },
    { label: 'Tentang', href: '#about' },
    { label: 'Keahlian', href: '#skills' },
    { label: 'Kontak', href: '#contact' },
  ],
  intro: {
    section: 'Intro',
    line1: 'Merancang sesuatu',
    line2: 'yang bisa',
    line3: 'dimainkan',
    accent: 'line3',
    coverLabel: 'Sampul',
    coverAlt: 'Rayhan Aditya dengan kemeja putih terbuka, membelakangi kamera',
    note: 'Mahasiswa Informatika di Universitas Negeri Malang, semester enam. Saya membangun antarmuka dan game-game kecil, dan bagian paling menariknya ada di titik temu keduanya.',
    metrics: [
      { value: '06', label: 'Semester · S1 Informatika' },
      { value: '02', label: 'Sertifikat · Cisco + IBLU' },
      { value: '04', label: 'Copyrights · Kemenkumham RI' },
    ],
    scroll: 'Gulir',
  },
  ticker: ['Web app', 'Game', 'Aplikasi mobile', 'AI tools', 'Sistem realtime', 'Alat belajar'],
  work: {
    section: 'Karya pilihan',
    headingPre: 'Yang saya buat, ',
    headingSoft: 'kebanyakan di malam hari',
    some: 'Beberapa karya saya',
    privateBadge: 'belum publik',
    openNewTab: 'dibuka di tab baru',
  },
  projects: [
    {
      kind: 'Pendidikan · Produksi tim',
      blurb:
        'Satu semester jadi QA dan kontributor kode di platform belajar matematika yang sudah live: sebelas temuan tercatat, lalu sebagian besar saya perbaiki sendiri — tujuh belas commit di monorepo Next.js dan NestJS.',
      alt: 'KompNUMora burung hantu tersusun dari bentuk tangram di latar ungu',
    },
    {
      kind: 'Aplikasi desktop · Python',
      blurb:
        'Aplikasi desktop offline yang me-render video teks animasi bergaya Manim dari sebuah form: pilih gaya, tekan Generate, unduh. Python, Manim, dan FFmpeg sudah dibundel; antarmukanya dua bahasa.',
      alt: 'Kartu judul Manim Made Simple dengan tanda Mms dan tagline Animated text videos, no coding needed',
    },
    {
      kind: 'Realtime · Web app',
      blurb:
        'Ruang belajar yang dimasuki lewat kode enam karakter: satu timer Pomodoro yang dipegang server, presence yang tetap ada setelah refresh, dan YouTube yang serempak di semua layar.',
      alt: 'Lobi StudyRoom dengan panel buat-ruang dan gabung-ruang di samping pratinjau ruang aktif',
    },
    {
      kind: 'PWA · Local-first',
      blurb:
        'Log konsistensi yang datanya tidak keluar dari HP kecuali kamu izinkan: satu foto bukti per rencana, IndexedDB dan OPFS di baliknya, semuanya bisa diekspor jadi .cmx.zip.',
      alt: 'Layar hari ini ConsistencyMaxxing dengan rencana workout berisi repetisi, beban, dan target set',
    },
    {
      kind: 'Mobile · Gamifikasi',
      blurb:
        'Aplikasi pemulihan terumbu karang yang dibangun di atas framework Octalysis untuk menggeser orang dari plastik sekali pakai; karangnya digambar CustomPainter dan dianimasikan dengan fragment shader.',
      alt: 'Empat layar ponsel Terumbu Kita: beranda terumbu, misi harian, komunitas, dan dampak terukur',
    },
    {
      kind: 'Security · Python',
      blurb:
        'Satu sidik jari per penerima, diselipkan ke gambar dokumen tanpa mengubah tampilannya, sehingga bocoran bahan ajar bisa ditelusuri ke satu orang.',
      alt: 'Form web Pelacak Bocor yang menerbitkan bahan ber-watermark untuk daftar penerima',
    },
    {
      kind: 'Game · Browser',
      blurb:
        'Satire atas engagement loop: kartu-kartu keputusan dimainkan di atas diorama pixel-art yang hidup. 63.000 headless run dipakai untuk menyetel kurva burnout-nya.',
      alt: 'Layar judul ChurnNBurn menyala di atas perkantoran pixel-art pada malam hari, dengan tombol mulai dan kredit',
    },
    {
      kind: 'AI tool · Web app',
      blurb:
        'CV dinilai terhadap lowongan lewat pemeriksaan kata kunci, bullet, dan struktur yang deterministik lebih dulu; usulan model jadi lapisan opsional di atasnya. Dua bahasa, Inggris dan Indonesia.',
      alt: 'Langkah mengisi lowongan di ResumeLens dengan contoh CV dan lowongan backend engineer terisi otomatis',
    },
  ],
  about: {
    section: 'Tentang',
    headingPre: 'Saya membuat software yang ',
    headingAccent: 'punya karakter',
    headingRest: ', bukan cuma berfungsi.',
    paragraphs: [
      'Saya mahasiswa Informatika di Universitas Negeri Malang, sekarang di semester enam. Sebagian besar yang saya bisa saya bangun di atas materi kuliah: antarmuka yang merespons, game-game kecil, dan eksperimen dengan AI. Salah satu eksperimen itu — watermark tak kasatmata yang menelusuri bocoran dokumen ke satu penerima — jadi juara tiga jalur kriptografi dan keamanan data CAPSTONE 2026, kompetisi proyek mahasiswa di jurusan, dan empat karya saya terdaftar sebagai hak cipta.',
      'Saya belum pernah magang, jadi itu yang saya cari: tim tempat saya bisa mengirim pekerjaan nyata dan diberi tahu kalau hasilnya belum cukup bagus. Sambil menunggu, saya jaga tempo — prototipe dulu, poles kemudian. Pengalaman terdekat: satu semester jadi QA dan kontributor kode di platform belajar matematika yang sudah live, tempat saya mencatat sebelas temuan lalu memperbaiki sebagian besarnya.',
    ],
    facts: [
      { k: 'Kuliah', v: 'S1 Teknik Informatika, UM' },
      { k: 'Semester', v: '06' },
      { k: 'Penghargaan', v: 'CAPSTONE 2026 · juara ketiga' },
      { k: 'Sertifikasi', v: 'Cisco IT Essentials 8 · IBLU Data Analyst' },
      { k: 'Stack', v: 'TS · React · Node · Python · SQL' },
    ],
    timeline: 'Linimasa',
  },
  skills: {
    section: 'Keahlian',
    headingPre: 'Yang saya pakai, ',
    headingSoft: 'dikelompokkan berdasarkan bidangnya',
    groups: ['Engineering', 'Backend & Data', 'Grafis & Animasi'],
  },
  experience: [
    {
      period: 'Semester 06',
      role: 'S1 Teknik Informatika, Universitas Negeri Malang',
      note: 'Sarjana Informatika, 117 SKS selesai, IPK 3,80.',
    },
    {
      period: 'Okt–Nov 2026',
      role: 'QA & Kontributor Kode — Numora',
      note: 'QA manual dan 17 commit di platform matematika Next.js/NestJS yang sudah live (hellonumora.com): sebelas temuan tercatat, lalu sebagian besar saya perbaiki.',
    },
    {
      period: 'Nov 2026',
      role: 'Juara Ketiga — CAPSTONE 2026',
      note: 'Pelacak Bocor juara tiga jalur kriptografi dan keamanan data di kompetisi proyek mahasiswa jurusan.',
    },
    {
      period: 'Jun–Agu 2026',
      role: 'Ketua kelompok KKN — Desa Kidangbang',
      note: 'Memimpin 29 mahasiswa selama tujuh minggu; tiga outputnya terdaftar sebagai hak cipta.',
    },
    {
      period: 'Agu 2026',
      role: 'IT Essentials 8, Cisco Networking Academy',
      note: 'Diselesaikan lewat kelas NetAcad yang diampu Universitas Negeri Malang.',
    },
    {
      period: 'Jul 2025',
      role: 'Certified Data Analyst — IBLU Academy',
      note: 'Asesmen kompetensi Microsoft Excel, skor 877 dari ambang 700; empat dari enam kompetensi di 100%.',
    },
    {
      period: '2025–2026',
      role: 'Empat sertifikat HKI — DGIP Kemenkumham RI',
      note: 'Sebuah sistem pemesanan, satu poster, dan karya video terdaftar sebagai hak cipta — nomor 000892602, 001403519, 001405459, 001405523.',
    },
  ],
  contact: {
    section: 'Kontak',
    headline: 'Ayo bikin sesuatu yang bisa dimainkan',
    lines: ['Terbuka untuk magang — Malang atau remote.'],
  },
}

const projectBase = [
  {
    index: '01',
    title: 'Numora',
    year: '2026',
    stack: ['Next.js', 'NestJS', 'PostgreSQL'],
    slug: 'numora',
    href: 'https://hellonumora.com',
  },
  {
    index: '02',
    title: 'Manim Made Simple',
    year: '2026',
    stack: ['Python', 'Manim', 'Electron'],
    slug: 'manim-made-simple',
    href: 'https://github.com/RayDitya12/manim-made-simple',
  },
  {
    index: '03',
    title: 'StudyRoom',
    year: '2026',
    stack: ['TypeScript', 'Socket.IO', 'React'],
    slug: 'studyroom',
    href: 'https://github.com/RayDitya12/Study-Room',
  },
  {
    index: '04',
    title: 'ConsistencyMaxxing',
    year: '2026',
    stack: ['TypeScript', 'Dexie', 'Vite PWA'],
    slug: 'consistencymaxxing',
    href: 'https://github.com/RayDitya12/ConsistencyMaxxing',
  },
  {
    index: '05',
    title: 'Terumbu Kita',
    year: '2026',
    stack: ['Dart', 'Flutter', 'GLSL'],
    slug: 'terumbu-kita',
    href: 'https://github.com/RayDitya12/terumbu-kita',
  },
  {
    index: '06',
    title: 'Pelacak Bocor',
    year: '2026',
    stack: ['Python', 'NumPy', 'Flask'],
    slug: 'pelacak-bocor',
    href: 'https://github.com/RayDitya12/pelacak-bocor',
  },
  {
    index: '07',
    title: 'ChurnNBurn',
    year: '2026',
    stack: ['JavaScript', 'Canvas', 'Node'],
    slug: 'churnnburn',
    href: '',
  },
  {
    index: '08',
    title: 'ResumeLens',
    year: '2026',
    stack: ['Next.js', 'Gemini API', 'Tailwind'],
    slug: 'resumelens',
    href: '',
  },
]

const skillItems = [
  ['TypeScript', 'React', 'Next.js', 'Node', 'NestJS', 'Python'],
  ['SQL', 'PostgreSQL', 'Drizzle', 'WebSocket', 'Flask'],
  ['Flutter / Dart', 'GLSL', 'Three.js', 'Manim'],
]

const experienceLinks = ['', 'https://github.com/ayiinee/Numora', asset('/certificates/capstone-2026-3rd-winner.pdf'), '', 'https://www.credly.com/badges/47113bba-baad-4ac3-886a-3d94cf60d8da', asset('/certificates/iblu-certified-data-analyst.pdf'), '']

const socials = [
  { label: 'GitHub', href: 'https://github.com/RayDitya12', handle: '@RayDitya12' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rayhan-aditya-d3v/', handle: '/in/rayhan-aditya-d3v' },
  { label: 'Instagram', href: 'https://www.instagram.com/ryzzhan12', handle: '@ryzzhan12' },
]

function build(t: Texts) {
  return {
    header: t.header,
    identity: {
      name: shared.name,
      timezone: shared.timezone,
      location: shared.location,
      email: shared.email,
      roles: t.roles,
      status: t.status,
    },
    nav: t.nav,
    intro: {
      section: t.intro.section,
      accent: t.intro.accent,
      line1: t.intro.line1,
      line2: t.intro.line2,
      line3: t.intro.line3,
      scroll: t.intro.scroll,
      cover: {
        label: t.intro.coverLabel,
        caption: shared.name,
        alt: t.intro.coverAlt,
        src: shared.cover.src,
        srcSet: shared.cover.srcSet,
        sizes: shared.cover.sizes,
        width: shared.cover.width,
        height: shared.cover.height,
      },
      note: t.intro.note,
      metrics: t.intro.metrics,
    },
    ticker: t.ticker,
    work: t.work,
    projects: projectBase.map((base, i) => ({
      ...base,
      kind: t.projects[i].kind,
      blurb: t.projects[i].blurb,
      still: { slug: base.slug, alt: t.projects[i].alt },
    })),
    about: t.about,
    skills: {
      section: t.skills.section,
      headingPre: t.skills.headingPre,
      headingSoft: t.skills.headingSoft,
      groups: t.skills.groups.map((group, i) => ({ group, items: skillItems[i] })),
    },
    experience: t.experience.map((item, i) => ({ ...item, href: experienceLinks[i] })),
    contact: { ...t.contact, socials },
  }
}

export const bundles = { en: build(en), id: build(id) }

export type SiteCopy = typeof bundles.en

/** Structural fields components read that never change per language. */
export interface Project {
  index: string
  title: string
  kind: string
  blurb: string
  year: string
  stack: string[]
  still: { slug: string; alt: string }
  href: string
}
