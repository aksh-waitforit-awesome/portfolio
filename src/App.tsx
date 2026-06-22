import React, { useState, useEffect } from "react"
import ContactForm from "./components/ContactForm"
// ==========================================
// CUSTOM SVG ICONS (Reliable & Self-contained)
// ==========================================
const IconGithub = () => (
  <svg
    className="w-5 h-5"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
)

const IconExternalLink = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
    />
  </svg>
)

const IconMail = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
)

const IconCheck = () => (
  <svg
    className="w-5 h-5 text-green-400"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

const IconCopy = () => (
  <svg
    className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
    />
  </svg>
)

const IconAcademic = () => (
  <svg
    className="w-8 h-8 text-violet-500"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 14l9-5-9-5-9 5 9 5z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14v7" />
  </svg>
)

const IconChevronDown = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
)

// ==========================================
// SCROLL-ANIMATION CONTAINER (Simplified to Static to remove scroll-fade animations)
// ==========================================
interface FadeInUpProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

const FadeInUp: React.FC<FadeInUpProps> = ({ children, className = "" }) => {
  return <div className={className}>{children}</div>
}

// ==========================================
// TYPES & DATA DEFINITIONS
// ==========================================
interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  features: string[]
  tags: string[]
  liveLink: string
  githubLink: string
  large?: boolean
  accentClass: string
}

const PROJECTS_DATA: Project[] = [
  {
    id: "curry-chapter-admin",
    title: "Curry Chapter",
    subtitle: "Admin & Staff Portal",
    description:
      "A highly robust and responsive restaurant management dashboard built to empower restaurant administrators and operations teams. Designed with advanced telemetry, live state, and strict layout discipline.",
    features: [
      "Role-based authentication & access controls",
      "Dynamic interactive menu management system",
      "Real-time order workflow monitoring",
      "Comprehensive staff & operations scheduler",
      "Rich operational analytics visual charts",
      "Tailwind containerized dashboard layout",
      "use redis for caching menu & categories",
    ],
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "JWT Auth",
      "Redis",
    ],
    liveLink: "https://restaurant-managment-system-rm11.vercel.app/",
    githubLink: "#",
    accentClass: "from-blue-600/20 to-indigo-600/20 hover:border-blue-500/50",
  },
  {
    id: "curry-chapter-customer",
    title: "Curry Chapter",
    subtitle: "Customer Platform",
    description:
      "A gorgeous, mobile-first consumer application engineered to optimize digital dining discovery and ordering paths. Built for speed, fluid tactile interactions, and clear conversion paths.",
    features: [
      "Frictionless menu exploration & semantic cataloging",
      "Live search query matching and instant tag filters",
      "Robust state-driven client-side shopping cart",
      "Instant multi-step customer checkout checkout flow",
      "Fluid, responsive mobile layouts with native feel",
      "Secure API integration for customer accounts",
    ],
    tags: [
      "React",
      "Tailwind CSS",
      "REST API",
      "State Management",
      "Mobile-First",
    ],
    liveLink: "https://restaurant-managment-system-eight.vercel.app/",
    githubLink: "#",
    accentClass: "from-purple-600/20 to-pink-600/20 hover:border-purple-500/50",
  },
  {
    id: "snapgram",
    title: "Snapgram Social Platform",
    subtitle: "Social Media Platform with Real-time Chat & Notifications",
    description:
      "An incredibly sophisticated social networking ecosystem that emulates modern microblogging workflows. Built to showcase complex backend database architectures, storage optimization, live interactions, and secure communication protocols.",
    features: [
      "Secure custom multi-factor JWT identity management",
      "Rich user profiles with editable states",
      "Create posts, story, comment, reply  and chat in real time",
      "likes post comment and reply ",
      "preload optimizatization for smooth ui experince",
      "Real-time, persistent chat rooms powered by Websocket client & server logic",
      "Instantly responsive layout utilizing a gorgeous dark glass design language",
      "Custom notification system mapping back to activity histories",
    ],
    tags: [
      "MERN Stack",
      "Socket.IO",
      "React Query",
      "Prisma",
      "TypeScript",
      "PostgreSQL",
      "JWT",
      "Cloud Storage",
    ],
    liveLink: "https://snapgram-by-aksh.onrender.com",
    githubLink: "#",
    large: true,
    accentClass:
      "from-violet-600/30 via-fuchsia-600/20 to-cyan-600/30 hover:border-violet-500/50",
  },
]

const SKILLS_DATA = {
  Frontend: [
    "React",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "React Query",
    "Vite",
    "HTML5",
    "CSS3",
  ],
  Backend: [
    "Node.js",
    "Express.js",
    "REST APIs",
    "JWT Authentication",
    "Socket.IO",
  ],
  Database: ["PostgreSQL", "Prisma", "MongoDB", "Mongoose", "Redis"],
  Tools: ["Git", "GitHub", "VS Code", "Postman"],
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home")
  const [selectedSkillCategory, setSelectedSkillCategory] =
    useState<keyof typeof SKILLS_DATA>("Frontend")
  const [copiedEmail, setCopiedEmail] = useState(false)

  // Scroll spy to active navigation link
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "education",
        "contact",
      ]
      const currentScroll = window.scrollY + 120

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (currentScroll >= top && currentScroll < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans antialiased selection:bg-violet-500 selection:text-white overflow-x-hidden">
      {/* Decorative Grids and Light Orbs */}
      <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f12_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f12_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      {/* Global Navigation Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-violet-600 to-blue-600 flex items-center justify-center font-bold text-sm tracking-widest shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform">
              AB
            </div>
            <span className="font-semibold text-lg tracking-tight bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent group-hover:text-white transition-colors">
              Akshat Bhorde
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {[
              "home",
              "about",
              "skills",
              "projects",
              "education",
              "contact",
            ].map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className={`px-3 py-1.5 text-xs lg:text-sm font-medium uppercase tracking-wider rounded-md transition-all ${
                  activeSection === section
                    ? "text-white bg-white/5"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {section}
              </a>
            ))}
          </nav>

          {/* Call To Action button on navbar */}
          <div className="flex items-center">
            <a
              href="#contact"
              className="relative inline-flex items-center justify-center px-4 py-1.5 overflow-hidden font-medium text-xs text-white transition duration-300 ease-out border border-violet-500/30 rounded-lg group shadow-md"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-violet-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative group-hover:text-white flex items-center space-x-1">
                <span>Hire Me</span>
                <span className="text-violet-400 group-hover:text-white transition-colors">
                  →
                </span>
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden px-4"
      >
        <div className="max-w-5xl mx-auto text-center z-10">
          <FadeInUp className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-500/20"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-green-400">
              Available for Opportunities
            </span>
          </FadeInUp>

          <FadeInUp>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6">
              <span className="bg-gradient-to-r from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent block">
                Akshat Bhorde
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400 text-3xl sm:text-4xl md:text-5xl lg:text-6xl block mt-4 font-semibold">
                Full Stack Developer
              </span>
            </h1>
          </FadeInUp>

          <FadeInUp>
            <p className="text-base sm:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              Designing and implementing highly scalable web architectures with{" "}
              <span className="text-white font-medium">React</span>,{" "}
              <span className="text-white font-medium">Node.js</span>,{" "}
              <span className="text-white font-medium">Express</span>,{" "}
              <span className="text-white font-medium">PostgreSQL</span>,{" "}
              <span className="text-white font-medium">MongoDB</span>, and{" "}
              <span className="text-white font-medium">TypeScript</span>.
            </p>
          </FadeInUp>

          <FadeInUp>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#projects"
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-violet-600 to-blue-600 text-sm font-semibold rounded-xl hover:from-violet-500 hover:to-blue-500 transition-all shadow-lg shadow-violet-500/20 active:scale-95 text-center flex items-center justify-center space-x-2"
              >
                <span>Explore Featured Projects</span>
                <span>↓</span>
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-sm font-semibold rounded-xl transition-all active:scale-95 text-center block"
              >
                Get In Touch
              </a>
              <a
                href="https://github.com/aksh-waitforit-awesome"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-sm font-semibold rounded-xl transition-all active:scale-95 flex items-center justify-center space-x-2"
              >
                <IconGithub />
                <span>GitHub Profile</span>
              </a>
            </div>
          </FadeInUp>

          {/* Details Bar */}
          <FadeInUp className="mt-16 pt-8 border-t border-white/5 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
            <div>
              <span className="block text-xs uppercase text-neutral-500 tracking-wider mb-1">
                Focus
              </span>
              <span className="text-sm font-medium text-neutral-200">
                MERN Stack / Full-Stack Node.js
              </span>
            </div>
            <div>
              <span className="block text-xs uppercase text-neutral-500 tracking-wider mb-1">
                Credential
              </span>
              <span className="text-sm font-medium text-neutral-200">
                BCA Graduate • VNSGU
              </span>
            </div>
            <div className="col-span-2 md:col-span-1">
              <span className="block text-xs uppercase text-neutral-500 tracking-wider mb-1">
                Location
              </span>
              <span className="text-sm font-medium text-neutral-200">
                Surat, Gujarat, India
              </span>
            </div>
          </FadeInUp>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-neutral-500">
          <span className="text-xs tracking-widest uppercase mb-1">Scroll</span>
          <IconChevronDown />
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-24 bg-[#111111]/40 border-y border-white/5 relative px-4"
      >
        <div className="absolute inset-0 bg-radial-gradient from-violet-600/5 to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            {/* Header / Column 1 */}
            <div className="md:col-span-5">
              <FadeInUp>
                <span className="text-violet-500 font-bold uppercase tracking-widest text-xs sm:text-sm block mb-2">
                  Introduction
                </span>
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 text-white">
                  About Me
                </h2>
                <div className="h-1.5 w-20 bg-gradient-to-r from-violet-600 to-blue-500 rounded-full" />
              </FadeInUp>
            </div>

            {/* Content / Column 2 */}
            <div className="md:col-span-7">
              <FadeInUp className="space-y-6 text-neutral-300 text-base sm:text-lg leading-relaxed font-light">
                <p>
                  I'm{" "}
                  <strong className="text-white font-semibold">
                    Akshat Bhorde
                  </strong>
                  , a BCA graduate from{" "}
                  <span className="text-violet-400 font-medium">
                    VNSGU University
                  </span>{" "}
                  and a highly focused{" "}
                  <strong className="text-white font-medium">
                    Full Stack Developer
                  </strong>{" "}
                  specializing in the MERN Stack.
                </p>
                <p>
                  I enjoy mapping out structural requirements, designing elegant
                  RESTful APIs, and implementing clean reactive client code. My
                  core objective is building performant, real-world systems that
                  deliver perfect operational performance across every form
                  factor.
                </p>
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-start space-x-3 mt-6">
                  <div className="text-xl mt-0.5">💡</div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-0.5">
                      Recruiter Highlights
                    </h4>
                    <p className="text-xs text-neutral-400">
                      Deep MERN competencies, secure database schema setups,
                      custom webhooks, real-time sync systems, and optimized
                      asset handling.
                    </p>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 relative">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <FadeInUp>
              <span className="text-blue-500 font-bold uppercase tracking-widest text-xs sm:text-sm block mb-2">
                Competencies
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 text-white">
                Technical Skills
              </h2>
              <p className="text-neutral-400 max-w-xl mx-auto">
                A compiled spectrum of languages, framework stacks, databases,
                and structural utilities I deploy on production workflows.
              </p>
            </FadeInUp>
          </div>

          {/* Interactive Skill Category Switcher */}
          <FadeInUp className="flex flex-wrap justify-center gap-2 mb-10">
            {(Object.keys(SKILLS_DATA) as Array<keyof typeof SKILLS_DATA>).map(
              (category) => (
                <button
                  key={category}
                  onClick={() => setSelectedSkillCategory(category)}
                  className={`px-5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all border ${
                    selectedSkillCategory === category
                      ? "bg-gradient-to-tr from-violet-600 to-blue-600 text-white border-violet-500/50 shadow-md shadow-violet-600/10"
                      : "bg-white/5 text-neutral-400 border-white/5 hover:text-white hover:bg-white/10 hover:border-white/10"
                  }`}
                >
                  {category}
                </button>
              ),
            )}
          </FadeInUp>

          {/* Active Skills Cards Grid */}
          <FadeInUp>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {SKILLS_DATA[selectedSkillCategory].map((skill) => (
                <div
                  key={skill}
                  className="p-5 bg-[#111111]/80 border border-white/5 rounded-xl hover:border-violet-500/30 hover:-translate-y-1 transition-all group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs uppercase tracking-widest font-semibold text-neutral-500 group-hover:text-violet-400 transition-colors">
                      {selectedSkillCategory}
                    </span>
                    <div className="w-1.5 h-1.5 rounded-full bg-violet-500 opacity-60 group-hover:scale-150 transition-all" />
                  </div>
                  <span className="text-base sm:text-lg font-semibold text-white tracking-tight">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </FadeInUp>

          {/* Quick summary of tech capability */}
          <FadeInUp className="mt-12 text-center text-xs text-neutral-500 max-w-2xl mx-auto uppercase tracking-widest">
            Always evolving • Solid architecture-first design principles •
            Standard semantic clean coding
          </FadeInUp>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section
        id="projects"
        className="py-24 bg-[#111111]/40 border-y border-white/5 px-4 relative"
      >
        <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <FadeInUp>
              <span className="text-violet-500 font-bold uppercase tracking-widest text-xs sm:text-sm block mb-2">
                Development Portfolio
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 text-white">
                Featured Projects
              </h2>
              <p className="text-neutral-400 max-w-2xl mx-auto">
                These projects highlight advanced architectural decisions,
                structural database schema mapping, and smooth state handling.
              </p>
            </FadeInUp>
          </div>

          {/* RESPONSIVE LAYOUT FOR DEMO CARDS */}
          <div className="space-y-6">
            {/* Top Row: Two Equal-Width Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS_DATA.filter((p) => !p.large).map((project) => (
                <FadeInUp key={project.id} className="h-full">
                  <div
                    className={`p-6 sm:p-8 bg-gradient-to-br ${project.accentClass} border border-white/5 rounded-2xl h-full flex flex-col justify-between hover:scale-[1.01] transition-all group`}
                  >
                    <div>
                      {/* Tags & Action Row */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-[10px] sm:text-xs font-semibold bg-white/5 border border-white/10 rounded-md text-neutral-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Headings */}
                      <div className="mb-4">
                        <span className="text-violet-400 text-xs font-semibold tracking-wider uppercase block mb-1">
                          {project.subtitle}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white group-hover:text-violet-300 transition-colors">
                          {project.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light mb-6">
                        {project.description}
                      </p>

                      {/* Feature Bullet Points */}
                      <div className="mb-8">
                        <h4 className="text-xs uppercase font-bold text-neutral-400 tracking-wider mb-3">
                          Key Solutions Built:
                        </h4>
                        <ul className="space-y-2 text-xs sm:text-sm text-neutral-300">
                          {project.features.map((feature, fIdx) => (
                            <li
                              key={fIdx}
                              className="flex items-start space-x-2"
                            >
                              <span className="mt-0.5">
                                <IconCheck />
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div className="grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-white/5">
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 bg-white text-black font-semibold text-xs rounded-xl hover:bg-neutral-200 transition-colors text-center flex items-center justify-center space-x-1"
                      >
                        <span>Live Preview</span>
                        <IconExternalLink />
                      </a>
                      <button
                        className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 font-semibold text-xs text-white rounded-xl transition-colors flex items-center justify-center space-x-1 cursor-not-allowed group/btn"
                        title="Repository details available on request"
                      >
                        <IconGithub />
                        <span className="text-neutral-400 group-hover/btn:text-white transition-colors">
                          Private Repo
                        </span>
                      </button>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>

            {/* Second Row: One Full-Width Highlight Card */}
            {PROJECTS_DATA.filter((p) => p.large).map((project) => (
              <FadeInUp key={project.id}>
                <div
                  className={`p-6 sm:p-10 md:p-12 bg-gradient-to-br ${project.accentClass} border border-white/10 rounded-2xl flex flex-col justify-between hover:scale-[1.005] transition-all group relative overflow-hidden`}
                >
                  {/* Decorative Glow inside the card */}
                  <div className="absolute right-0 top-0 w-96 h-96 bg-violet-600/10 rounded-full blur-[80px] pointer-events-none" />

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                      <span className="inline-flex items-center space-x-1 px-3 py-1 bg-violet-500/20 border border-violet-500/30 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider text-violet-300">
                        ⭐ Highlight Project
                      </span>
                      {/* Tech stack badges */}
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-[10px] sm:text-xs font-semibold bg-white/5 border border-white/10 rounded-md text-neutral-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
                      {/* Title & Desc */}
                      <div className="lg:col-span-6">
                        <span className="text-violet-400 text-sm font-bold tracking-wider uppercase block mb-1">
                          {project.subtitle}
                        </span>
                        <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
                          {project.title}
                        </h3>
                        <p className="text-neutral-300 text-sm sm:text-lg leading-relaxed font-light">
                          {project.description}
                        </p>
                      </div>

                      {/* Features Matrix */}
                      <div className="lg:col-span-6">
                        <h4 className="text-xs uppercase font-bold text-neutral-400 tracking-wider mb-4">
                          Advanced Full-Stack Engineering Highlights:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {project.features.map((feature, fIdx) => (
                            <div
                              key={fIdx}
                              className="flex items-start space-x-2 text-xs sm:text-sm text-neutral-300"
                            >
                              <span className="mt-0.5">
                                <IconCheck />
                              </span>
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 pt-8 border-t border-white/5 relative z-10">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-8 py-3.5 bg-white text-black font-semibold text-sm rounded-xl hover:bg-neutral-200 transition-colors text-center flex items-center justify-center space-x-2"
                    >
                      <span>Launch Snapgram Platform</span>
                      <IconExternalLink />
                    </a>
                    <button
                      className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 font-semibold text-sm text-white rounded-xl transition-colors flex items-center justify-center space-x-2 cursor-not-allowed group/btn"
                      title="Repository details available on request"
                    >
                      <IconGithub />
                      <span className="text-neutral-400 group-hover/btn:text-white transition-colors">
                        Private GitHub Repository
                      </span>
                    </button>
                    <span className="text-xs text-neutral-500 italic mt-2 sm:mt-0">
                      *Recruiter review credentials available instantly inside
                      live app
                    </span>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 px-4 relative">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <FadeInUp>
              <span className="text-blue-500 font-bold uppercase tracking-widest text-xs sm:text-sm block mb-2">
                Qualifications
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
                Education
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-blue-600 to-violet-500 rounded-full mx-auto" />
            </FadeInUp>
          </div>

          <FadeInUp>
            <div className="p-8 sm:p-10 bg-[#111111]/80 border border-white/5 rounded-2xl hover:border-violet-500/20 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group relative overflow-hidden">
              <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-violet-600 to-blue-500" />

              <div className="flex items-start space-x-5">
                <div className="p-3.5 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">
                  <IconAcademic />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 bg-violet-500/10 text-violet-400 text-xs font-semibold rounded-full mb-2">
                    Graduated Degree Program
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-1">
                    Bachelor of Computer Applications (BCA)
                  </h3>
                  <p className="text-neutral-400 text-sm sm:text-base">
                    VNSGU University (Veer Narmad South Gujarat University)
                  </p>
                </div>
              </div>

              <div className="text-left md:text-right border-t md:border-t-0 border-white/5 pt-4 md:pt-0 w-full md:w-auto">
                <span className="block text-xs uppercase text-neutral-500 tracking-wider">
                  Field of Focus
                </span>
                <span className="text-sm font-semibold text-neutral-200">
                  Software Engineering & Computer Science Basics
                </span>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-24 bg-[#111111]/40 border-t border-white/5 px-4 relative"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <FadeInUp>
              <span className="text-violet-500 font-bold uppercase tracking-widest text-xs sm:text-sm block mb-2">
                Hire Akshat
              </span>
              <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-4">
                Let's Connect
              </h2>
              <p className="text-neutral-400 max-w-xl mx-auto">
                Ready to review full source repos, set up code trials, or
                schedule interviews? Reach out directly via the fast-channels
                below.
              </p>
            </FadeInUp>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Direct Email Card */}
            <FadeInUp>
              <ContactForm />
            </FadeInUp>

            {/* GitHub Card */}
            <FadeInUp>
              <div className="p-6 bg-[#111111]/90 border border-white/5 hover:border-blue-500/30 rounded-2xl flex flex-col justify-between h-full group">
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 group-hover:scale-105 transition-transform">
                      <IconGithub />
                    </div>
                    <div>
                      <h3 className="text-sm uppercase tracking-wider text-neutral-500 font-semibold">
                        GitHub Directory
                      </h3>
                      <p className="text-base sm:text-lg font-bold text-white mt-0.5">
                        @aksh-waitforit-awesome
                      </p>
                    </div>
                  </div>
                </div>

                {/* View Github Profile */}
                <a
                  href="https://github.com/aksh-waitforit-awesome"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-sm rounded-xl transition-colors text-center flex items-center justify-center space-x-2"
                >
                  <IconGithub />
                  <span>Open GitHub Directory</span>
                  <IconExternalLink />
                </a>
              </div>
            </FadeInUp>
          </div>

          {/* Quick Stats or Notes */}
          <FadeInUp className="text-center p-6 bg-white/5 border border-white/10 rounded-2xl">
            <span className="text-xs uppercase text-neutral-500 tracking-widest block mb-2">
              Preferred Tech Stack
            </span>
            <span className="text-sm font-semibold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              React • TypeScript • Tailwind • Express • Node.js • Prisma •
              PostgreSQL • MongoDB
            </span>
          </FadeInUp>
        </div>
      </section>

      {/* Global Footer */}
      <footer className="bg-[#0A0A0A] border-t border-white/5 py-12 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo Brand info */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-white mb-1">Akshat Bhorde</h3>
            <p className="text-sm text-neutral-500">
              MERN & Node.js Developer • Surat, Gujarat
            </p>
          </div>

          {/* Copyright Information */}
          <div className="text-center md:text-right">
            <p className="text-xs text-neutral-500">
              © {new Date().getFullYear()} Akshat Bhorde. All rights reserved.
            </p>
            <p className="text-[10px] text-neutral-600 mt-1">
              Engineered with extreme precision for professional recruiters.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
