// Single-page portfolio: all content is data-driven from the arrays below (sourced from gs-cv.pdf).
import { useEffect, useState } from 'react'

type Role = {
  year: string
  title: string
  type: string
  description: string
  tags: string[]
  url?: string
}

const experience: Role[] = [
  {
    year: '2026',
    title: 'Applied AI — Meta',
    type: 'Software Engineer 2 (E4) · London',
    description:
      'I post-train Meta’s frontier AI models (Muse Spark, Muse Wonder) with RLFT.',
    tags: ['Post-training', 'RLFT', 'Observability'],
  },
  {
    year: '2025',
    title: 'Login Security — Meta',
    type: 'Software Engineer 1 (E3) · London',
    description:
      'I built login security for Facebook, Instagram and Threads — endpoints for 1B+ users a day, as sole engineer. The systems catch 0.2M+ takeover attempts a year. I also built an AI diff reviewer handling 10+ PRs a day.',
    tags: ['Security', 'Scale — 1B+ users/day', 'AI review'],
  },
  {
    year: '2025',
    title: 'Docs AI — UiPath',
    type: 'Software Engineer 1 · Bengaluru',
    description:
      'I built a service that pulls docs from many sources behind one API. It let ten times more authors publish and saved $100k+ a year in licensing.',
    tags: ['Backend', 'Factory pattern', 'APIs'],
  },
  {
    year: '2025',
    title: 'GoQuant',
    type: 'Backend Engineer Intern · New York (Remote)',
    description:
      'I built a trading gateway for 15+ crypto exchanges, improved order execution, and led integration testing with a team of six. It earned me a full-time offer.',
    tags: ['Trading systems', 'Backend', 'Integration testing'],
  },
  {
    year: '2024',
    title: 'UiPath Apps — UiPath',
    type: 'Software Engineer Intern · Bengaluru',
    description:
      'I built Copy and Paste of Rules in UiPath Apps (MEAN stack) end to end — design, code and tests. It earned me a full-time offer.',
    tags: ['MEAN stack', 'Frontend', 'Testing'],
  },
]

const research: Role[] = [
  {
    year: '2026',
    title: 'APTFiNER',
    type: 'Bachelor Thesis · AMaL Lab, IIT Guwahati',
    description:
      'My thesis, with Prof. Ashish Anand. I used LLMs to translate NER training data without losing entity labels — 25% better than prior methods, with datasets for six low-resource languages. Published at LREC ’26.',
    tags: ['NLP', 'LLMs', 'NER'],
    url: 'https://lrec.elra.info/lrec2026-main-608',
  },
  {
    year: '2025',
    title: 'Zhang Lab — Purdue University',
    type: 'Research Intern · Guide: Prof. Yongle Zhang (Remote)',
    description:
      'I worked on debugging live cloud systems. I built Knob Injection — a simple way to change what a running program does, while it runs.',
    tags: ['Cloud systems', 'Debugging', 'Software flexibility'],
  },
  {
    year: '2025',
    title: 'Pei Lab — UMass Boston',
    type: 'Research Intern · Guide: Prof. Shichao Pei (Remote)',
    description:
      'I studied backdoor attacks on RAG systems, and proposed model editing — instead of fine-tuning — as a faster way to recover documents.',
    tags: ['LLM security', 'RAG', 'Model editing'],
  },
  {
    year: '2024',
    title: 'ChIRAAG',
    type: 'AVS Lab, IIT Guwahati · ISVLSI 2024',
    description:
      'I tested whether GPT-4 can write hardware assertions for Google’s OpenTitan. It could — and it found a real bug in ROM Control. Published at ISVLSI 2024.',
    tags: ['LLMs', 'Hardware verification', 'GPT-4'],
    url: 'https://ieeexplore.ieee.org/document/10682649',
  },
]

// College-era projects (IIT Guwahati, 2022—2024), shown under the College tabs.
type CollegeProject = {
  year: string
  title: string
  context: string
  description: string
  tags: string[]
  url?: string
}

const collegeProjects: CollegeProject[] = [
  {
    year: '2024',
    title: 'Few-Shot Segmentation using Rényi Divergence',
    context: 'Group Project · Guide: Prof. Arijit Sur',
    description:
      'I improved few-shot image segmentation (DIaM model) using Vision Transformers and Rényi divergence — better F1 in one- and five-shot settings.',
    tags: ['Vision Transformers', 'Segmentation', 'InfoMax'],
    url: 'https://drive.google.com/file/d/1PLrqTMcng1Er0pUozjlIydC-5k7pfBk5/view?usp=drive_link',
  },
  {
    year: '2024',
    title: 'RestrictedCred: Optimal VM Allocation',
    context: 'Group Project · Guide: Prof. Aryabhartta Sahu',
    description:
      'I wrote an algorithm to place virtual machines better in the cloud — higher utilisation, less wasted compute.',
    tags: ['Cloud', 'Optimisation', 'Distributed systems'],
    url: 'https://github.com/g-s01/restricted-cred',
  },
  {
    year: '2024',
    title: 'DDoc: Blockchain Document Ecosystem',
    context: 'Group Project · Kriti 2024, IIT Guwahati',
    description:
      'We built a tamper-proof way to issue and verify documents: Solidity contracts, IPFS storage, a Flutter app and a support chatbot.',
    tags: ['Solidity', 'IPFS', 'Flutter'],
    url: 'https://bit.ly/3SHtfYL',
  },
  {
    year: '2023',
    title: 'Quantum-Powered Business Rule Engine',
    context: 'Group Project · Gold Medal, 12th Inter-IIT Tech Meet, IIT Madras',
    description:
      'We used quantum computing (D-Wave) to rebook passengers after flight delays — faster than classical solvers. Gold Medal at Inter-IIT Tech Meet.',
    tags: ['Quantum computing', 'D-Wave', 'Gurobi'],
    url: 'https://bit.ly/3tCRDCf',
  },
  {
    year: '2022',
    title: 'Competitive Programming Helper Discord Bot',
    context: 'Group Project · Coding Club, IIT Guwahati',
    description:
      'A Discord bot for competitive-programming practice: problem picks, rating tracking, duels, contest reminders and leaderboards (Codeforces + AtCoder).',
    tags: ['discord.py', 'Firebase', 'APIs'],
    url: 'https://github.com/Sparsh752/TLE_Python',
  },
  {
    year: '2023',
    title: 'DB in C: Miniature DBMS',
    context: 'Individual Project',
    description:
      'I built a small database from scratch in C — insert, query and manage tables from a SQL-like command line.',
    tags: ['C', 'Databases', 'CLI'],
    url: 'https://github.com/g-s01/db-in-c',
  },
  {
    year: '2022',
    title: 'Eight Puzzle Solver',
    context: 'Course Project, System Software Lab · Guide: Prof. Pinaki Mitra',
    description:
      'A Python solver for the eight-puzzle using A* search (Manhattan distance), with a parity check for unsolvable states.',
    tags: ['Python', 'A* search', 'Algorithms'],
    url: 'https://github.com/g-s01/CS242_LabWork/tree/main/Lab_3/Assignment_2',
  },
]

// Positions held at IIT Guwahati, shown under the College tabs.
const leadership: CollegeProject[] = [
  {
    year: '2023—24',
    title: 'Competitive Programming Head',
    context: 'Coding Club, IIT Guwahati',
    description:
      'I ran India’s first inter-college ICPC camp (13 colleges, 6,000+ students) and built a C++ course from scratch.',
    tags: ['ICPC', 'Teaching', 'C++'],
  },
  {
    year: '2020',
    title: 'Live Class Coordination Team Leader',
    context: 'SOPAN-20',
    description:
      'I coordinated live IIT-faculty classes for 20 underprivileged JEE aspirants.',
    tags: ['Mentoring', 'JEE outreach'],
  },
  {
    year: '—',
    title: 'Mentor',
    context: 'Computer Science & Engineering Association (CSEA), IIT Guwahati',
    description:
      'I mentored 12 first-year students as they settled into college life.',
    tags: ['Mentoring'],
  },
  {
    year: '—',
    title: 'General Executive',
    context: 'Student Alumni Interaction Linkage (SAIL), IIT Guwahati',
    description:
      'I connected students with IIT Guwahati alumni for workshops and talks.',
    tags: ['Alumni relations', 'Events'],
  },
]

const keyCourses = [
  'Data Structures & Algorithms',
  'Machine Learning',
  'Deep Learning',
  'Artificial Intelligence',
  'Operating Systems',
  'Computer Networks',
  'Database Management Systems',
  'Computer Architecture',
  'High Performance Computing',
  'Linear Algebra',
  'Probability & Random Processes',
  'Discrete Mathematics',
  'Number Theory',
]

// Pre-college examination ranks (2021), shown in the pursuits card.
const preCollege: { exam: string; rank: string; detail: string }[] = [
  { exam: 'JEE Advanced 2021', rank: 'AIR 530', detail: 'Top 0.35% among 0.15M students across the country' },
  { exam: 'JEE Mains 2021', rank: 'AIR 359', detail: 'Top 0.025% among 0.94M students · Rank 1 in Physics & Maths countrywide' },
  { exam: 'KVPY SX 2021', rank: 'AIR 397', detail: 'KVPY scholarship — awarded to the top 2,000 students across the country' },
]

const skills = [
  'C',
  'C++',
  'Python',
  'TypeScript',
  'JavaScript',
  'Java',
  'Hack',
  'Solidity',
  'SQL / PostgreSQL',
  'Qiskit',
  'D-Wave',
  'Gurobi',
  'OR-Tools',
  'Bash',
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12 12 4M6 4h6v6" />
    </svg>
  )
}

// Contact logos: brand marks are filled, the rest reuse the site's stroke style.
function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.44 9.8 8.21 11.39.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.4 11.4 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.2 2.4 4.2 5.5v6.3ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.6V9h3.5v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.5C0 23.2.8 24 1.8 24h20.4c1 0 1.8-.8 1.8-1.8V1.7c0-1-.8-1.7-1.8-1.7Z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 4h4l1.7 4.5L8.4 10a12.5 12.5 0 0 0 5.6 5.6l1.5-2.3L20 15v4a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3 6.2 2 2 0 0 1 5 4Z" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  )
}

function CvIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-11Z" />
      <path d="M14 2.5v6h6M9 13h6M9 17h6" />
    </svg>
  )
}

// One row in the Experience / Research lists; the whole row links when the role has a URL.
function RoleRow({ role, index }: { role: Role; index: number }) {
  const body = (
    <>
      <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
      <div className="project-main">
        <div className="project-heading">
          <h3>{role.title}</h3>
          <span>{role.type}</span>
        </div>
        <p>{role.description}</p>
        <div className="tags">
          {role.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <span className="project-year">{role.year}</span>
    </>
  )
  return role.url ? (
    <a className="project-row project-row-link" href={role.url}>
      {body}
    </a>
  ) : (
    <article className="project-row">{body}</article>
  )
}

// One card in the College project/leadership grids.
function CollegeCard({ item }: { item: CollegeProject }) {
  const body = (
    <>
      <div className="college-card-head">
        <h3>{item.title}</h3>
        <span>{item.year}</span>
      </div>
      <p className="college-card-context">{item.context}</p>
      <p>{item.description}</p>
      <div className="tags">
        {item.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </>
  )
  return item.url ? (
    <a className="college-card" href={item.url}>
      {body}
    </a>
  ) : (
    <article className="college-card">{body}</article>
  )
}

type CollegeTab = 'projects' | 'leadership' | 'courses'

// Top-level views: About (home), Experience & Research, College & Pre-College, Now.
type PageTab = 'home' | 'work' | 'college' | 'now'

// Hash ↔ tab mapping, so /#now (and the /now/ redirect) opens the right view.
const pageFromHash = (): PageTab => {
  switch (window.location.hash) {
    case '#work':
      return 'work'
    case '#college':
      return 'college'
    case '#now':
      return 'now'
    default:
      return 'home'
  }
}

const hashForPage = (page: PageTab): string =>
  page === 'home' ? '#about' : `#${page}`

type Theme = 'light' | 'dark'

// Saved choice wins; otherwise follow the OS preference.
const initialTheme = (): Theme => {
  const saved = window.localStorage.getItem('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function App() {
  // Mobile nav toggle; desktop nav is always visible via CSS.
  const [menuOpen, setMenuOpen] = useState(false)
  // Which top-level tab is showing; starts from the URL hash (e.g. /#now).
  const [activePage, setActivePage] = useState<PageTab>(pageFromHash)
  // Active sub-tab inside the College tab.
  const [collegeTab, setCollegeTab] = useState<CollegeTab>('projects')
  // Light/dark theme; applied to <html data-theme> and remembered across visits.
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('theme', theme)
  }, [theme])

  const goToPage = (page: PageTab) => {
    setActivePage(page)
    setMenuOpen(false)
    window.history.replaceState(null, '', hashForPage(page))
    window.scrollTo({ top: 0 })
  }

  // About/Contact live on the landing page; switch home first, then scroll.
  const goHomeTo = (id: string) => {
    setActivePage('home')
    setMenuOpen(false)
    window.history.replaceState(null, '', '#about')
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 80)
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a
          className="wordmark"
          href="#intro"
          aria-label="Gautam Sharma, home"
          onClick={(event) => {
            event.preventDefault()
            goToPage('home')
          }}
        >
          <span>GS</span>
          <span>Gautam Sharma</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav
          id="primary-navigation"
          className={menuOpen ? 'nav nav-open' : 'nav'}
          aria-label="Primary navigation"
        >
          <button
            type="button"
            className={activePage === 'home' ? 'nav-btn nav-btn-active' : 'nav-btn'}
            aria-current={activePage === 'home' ? 'page' : undefined}
            onClick={() => goToPage('home')}
          >
            Intro
          </button>
          <button
            type="button"
            className={activePage === 'work' ? 'nav-btn nav-btn-active' : 'nav-btn'}
            aria-current={activePage === 'work' ? 'page' : undefined}
            onClick={() => goToPage('work')}
          >
            Experience &amp; Research
          </button>
          <button
            type="button"
            className={activePage === 'college' ? 'nav-btn nav-btn-active' : 'nav-btn'}
            aria-current={activePage === 'college' ? 'page' : undefined}
            onClick={() => goToPage('college')}
          >
            College &amp; Pre-College
          </button>
          <button
            type="button"
            className={activePage === 'now' ? 'nav-btn nav-btn-active' : 'nav-btn'}
            aria-current={activePage === 'now' ? 'page' : undefined}
            onClick={() => goToPage('now')}
          >
            Now
          </button>
          <button type="button" className="nav-btn" onClick={() => goHomeTo('contact')}>
            Contact
          </button>
        </nav>

        <button
          type="button"
          className="theme-toggle"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={theme === 'dark'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
      </header>

      <main id="top">
        {/* Landing page: intro only — detail lives under the two tabs below. */}
        {activePage === 'home' && (
        <section className="hero" id="intro" aria-labelledby="intro-title">
          <div className="hero-kicker">
            <span>Software Engineer · Applied AI at Meta</span>
            <span>Based in London, United Kingdom</span>
          </div>
          <div className="hero-main">
            <h1 id="intro-title">
              I build secure systems
              <br />
              for the <em>intelligent web.</em>
            </h1>
            {/* Photo sits under “Based in London” on the right of the hero. */}
            <figure className="hero-photo">
              <img src="/gs01-pfp.jpg" alt="Portrait of Gautam Sharma" width="400" height="400" />
              <figcaption>Gautam Sharma</figcaption>
            </figure>
          </div>
          <div className="hero-bottom">
            <p>
              I’m Gautam Sharma. I work on AI post-training at Meta; before that, login
              security at billion-user scale. I like hard problems where correctness, scale
              and learning meet.
            </p>
            <div className="hero-links">
              <button type="button" className="text-link" onClick={() => goToPage('work')}>
                View experience <span>↓</span>
              </button>
              <button type="button" className="text-link" onClick={() => goToPage('college')}>
                College &amp; pre-college <span>↓</span>
              </button>
              <a className="text-link" href="/cv.html">
                View CV <span>→</span>
              </a>
            </div>
          </div>
        </section>
        )}

        <div className={activePage === 'home' ? 'content-grid' : 'content-grid content-grid-single'}>
          <div className="primary-column">
            {activePage === 'work' && (
              <>
                <div className="section-heading page-heading">
                  <h2>Experience &amp; Research</h2>
                  <span>Meta · UiPath · GoQuant · Labs</span>
                </div>
            <section className="work-section" id="experience" aria-labelledby="experience-title">
              <div className="section-heading">
                <h2 id="experience-title">Experience</h2>
                <span>2024—Present</span>
              </div>
              <div className="project-list">
                {experience.map((role, index) => (
                  <RoleRow key={role.title} role={role} index={index} />
                ))}
              </div>
            </section>

            <section className="work-section" id="research" aria-labelledby="research-title">
              <div className="section-heading">
                <h2 id="research-title">Research &amp; projects</h2>
                <span>2023—2026</span>
              </div>
              <div className="project-list">
                {research.map((role, index) => (
                  <RoleRow key={role.title} role={role} index={index} />
                ))}
              </div>
            </section>
              </>
            )}

            {activePage === 'college' && (
              <>
                <div className="section-heading page-heading">
                  <h2>College &amp; Pre-College</h2>
                  <span>IIT Guwahati · 2021—2025</span>
                </div>
            {/* College years at IIT Guwahati, split into switchable sub-tabs. */}
            <section className="work-section" id="college" aria-labelledby="college-title">
              <div className="section-heading">
                <h2 id="college-title">College — IIT Guwahati</h2>
                <span>2021—2025</span>
              </div>
              <div className="tabs" role="tablist" aria-label="College highlights">
                <button
                  type="button"
                  role="tab"
                  aria-selected={collegeTab === 'projects'}
                  className={collegeTab === 'projects' ? 'tab tab-active' : 'tab'}
                  onClick={() => setCollegeTab('projects')}
                >
                  Projects
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={collegeTab === 'leadership'}
                  className={collegeTab === 'leadership' ? 'tab tab-active' : 'tab'}
                  onClick={() => setCollegeTab('leadership')}
                >
                  Leadership
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={collegeTab === 'courses'}
                  className={collegeTab === 'courses' ? 'tab tab-active' : 'tab'}
                  onClick={() => setCollegeTab('courses')}
                >
                  Key courses
                </button>
              </div>

              {collegeTab === 'projects' && (
                <div className="college-grid" role="tabpanel">
                  {collegeProjects.map((item) => (
                    <CollegeCard key={item.title} item={item} />
                  ))}
                </div>
              )}
              {collegeTab === 'leadership' && (
                <div className="college-grid" role="tabpanel">
                  {leadership.map((item) => (
                    <CollegeCard key={item.title} item={item} />
                  ))}
                </div>
              )}
              {collegeTab === 'courses' && (
                <div role="tabpanel">
                  <p className="courses-intro">
                    B.Tech in Computer Science &amp; Engineering with a Minor in
                    Data Science &amp; Artificial Intelligence, IIT Guwahati (Nov 2021 — Jun
                    2025).
                  </p>
                  <div className="tags tags-large">
                    {keyCourses.map((course) => (
                      <span key={course}>{course}</span>
                    ))}
                  </div>
                  <p className="courses-intro">
                    Honours along the way: ICPC Prelims AIR 163 · Codeforces Global Rank 90 ·
                    APAC Terminal Rank 4 · Abstractify (IIT Delhi) Rank 3 · Amazon ML Summer
                    School.
                  </p>
                </div>
              )}
            </section>

            {/* Pre-college pursuits card: entrance-examination ranks from 2021. */}
            <section className="rank-card" aria-labelledby="precollege-title">
              <div className="profile-title">
                <p id="precollege-title">Pre-college pursuits</p>
                <span>Before IIT · 2021</span>
              </div>
              <div className="rank-grid">
                {preCollege.map((entry) => (
                  <div className="rank-entry" key={entry.exam}>
                    <p className="rank-value">{entry.rank}</p>
                    <p className="rank-exam">{entry.exam}</p>
                    <p className="rank-detail">{entry.detail}</p>
                  </div>
                ))}
              </div>
            </section>
              </>
            )}

            {activePage === 'now' && (
              <>
                {/* Now view: same shell/cards as the rest of the site. */}
                <div className="section-heading page-heading">
                  <h2>Now</h2>
                  <span>Last updated 26 Oct 2026</span>
                </div>
                <p className="now-intro">
                  What I’m focused on <em>right now</em> — in the spirit of the{' '}
                  <a href="https://nownownow.com/about">now movement</a>.
                </p>
                <div className="college-grid">
                  <article className="college-card">
                    <div className="college-card-head">
                      <h3>Where I’m working</h3>
                    </div>
                    <p>
                      Meta, London. I post-train frontier models (Muse Spark, Muse Wonder) with
                      RLFT, and lead observability for Security, Privacy &amp; Trust.
                    </p>
                  </article>
                  <article className="college-card">
                    <div className="college-card-head">
                      <h3>What I’m learning</h3>
                    </div>
                    <p>
                      RLFT up close — DevEx, CLIs and beyond. Observability at very large scale.
                      And LLM security on the side: RAG backdoors, model editing.
                    </p>
                  </article>
                  <article className="college-card">
                    <div className="college-card-head">
                      <h3>What I’m reading</h3>
                    </div>
                    <p>Mostly papers lately — post-training, RLFT, LLM security. Recommendations welcome.</p>
                  </article>
                  <article className="college-card">
                    <div className="college-card-head">
                      <h3>What’s next</h3>
                    </div>
                    <p>London is home base now, after Bengaluru and Guwahati. No big trip booked yet — taking suggestions.</p>
                  </article>
                </div>
              </>
            )}

            {activePage === 'home' && (
              <>
                {/* Landing entry cards into the two content tabs. */}
                <section aria-labelledby="explore-title">
                  <div className="section-heading">
                    <h2 id="explore-title">Explore</h2>
                  </div>
                  <div className="college-grid">
                    <button type="button" className="college-card entry-card" onClick={() => goToPage('work')}>
                      <div className="college-card-head">
                        <h3>Experience &amp; Research</h3>
                        <span>→</span>
                      </div>
                      <p>
                        Meta, UiPath, and GoQuant roles, plus APTFiNER, ChIRAAG, and Purdue /
                        UMass Boston research.
                      </p>
                    </button>
                    <button type="button" className="college-card entry-card" onClick={() => goToPage('college')}>
                      <div className="college-card-head">
                        <h3>College &amp; Pre-College</h3>
                        <span>→</span>
                      </div>
                      <p>
                        IIT Guwahati projects, leadership, and key courses — and pre-college
                        ranks (JEE, KVPY).
                      </p>
                    </button>
                  </div>
                </section>

            {/* All contact routes + CV live here; the sidebar links down to this section. */}
            <section className="notes-section" id="contact" aria-labelledby="contact-title">
              <div className="section-heading">
                <h2 id="contact-title">Contact</h2>
                <span>London, UK</span>
              </div>
              <div className="contact-list">
                <a href="mailto:gautam_sharma1@yahoo.com">
                  <span className="contact-icon">
                    <MailIcon />
                  </span>
                  <span className="contact-label">Email</span>
                  <span className="contact-value">gautam_sharma1@yahoo.com</span>
                  <ArrowIcon />
                </a>
                <a href="tel:+918595312271">
                  <span className="contact-icon">
                    <PhoneIcon />
                  </span>
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+91-8595312271</span>
                  <ArrowIcon />
                </a>
                <a href="/cv.html">
                  <span className="contact-icon">
                    <CvIcon />
                  </span>
                  <span className="contact-label">CV</span>
                  <span className="contact-value">View CV</span>
                  <ArrowIcon />
                </a>
                <a href="https://github.com/g-s01">
                  <span className="contact-icon contact-icon-brand">
                    <GithubIcon />
                  </span>
                  <span className="contact-label">GitHub</span>
                  <span className="contact-value">github.com/g-s01</span>
                  <ArrowIcon />
                </a>
                <a href="https://linkedin.com/in/g-s01">
                  <span className="contact-icon contact-icon-brand">
                    <LinkedinIcon />
                  </span>
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">linkedin.com/in/g-s01</span>
                  <ArrowIcon />
                </a>
              </div>
            </section>
              </>
            )}
          </div>

          {/* Profile sidebar: About page only, hidden on the other tabs. */}
          {activePage === 'home' && (
          <aside className="profile" id="about" aria-labelledby="about-title">
            <div className="portrait" aria-label="Monogram portrait of Gautam Sharma">
              <span>G</span>
              <span>S</span>
            </div>
            <div className="profile-title">
              <p>About</p>
              <span>London, UK</span>
            </div>
            <h2 id="about-title">Gautam Sharma</h2>
            <p className="pronunciation">Software Engineer 2 (E4) · Applied AI, Meta</p>
            <p className="bio">
              I post-train Meta’s frontier AI models (Muse Spark, Muse Wonder) with RLFT, and
              lead observability for Security, Privacy &amp; Trust.
            </p>
            <p className="bio bio-secondary">
              Before Meta I was at UiPath (Docs AI). I studied CS at IIT Guwahati — B.Tech
              ’25, minor in Data Science &amp; AI.
            </p>
            <dl>
              <div>
                <dt>Currently</dt>
                <dd>Applied AI (E4), Meta — London</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Post-training (RLFT) · Observability</dd>
              </div>
              <div>
                <dt>Previously</dt>
                <dd>Login Security, Meta; Docs AI, UiPath</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>B.Tech CSE, IIT Guwahati (2021—2025)</dd>
              </div>
            </dl>
            <div className="tags" aria-label="Technical skills">
              {skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <a
              className="availability"
              href="#contact"
              onClick={(event) => {
                event.preventDefault()
                goHomeTo('contact')
              }}
            >
              <span />
              Based in London — get in touch ↓
            </a>
          </aside>
          )}
        </div>
      </main>

      <footer>
        <p>Gautam Sharma — Applied AI at Meta, London.</p>
        <div>
          <span>© 2026 Gautam Sharma</span>
          <a
            href="#intro"
            onClick={(event) => {
              event.preventDefault()
              goToPage('home')
            }}
          >
            Back to intro ↑
          </a>
        </div>
      </footer>
    </div>
  )
}
