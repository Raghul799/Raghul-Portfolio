import './App.css'
import NS from './assets/NS.jpg'
import { EnvelopeIcon, PhoneIcon, MapPinIcon, AcademicCapIcon, ServerIcon, CubeIcon, WrenchScrewdriverIcon, SparklesIcon, CodeBracketIcon, GlobeAltIcon, BoltIcon, FireIcon, DevicePhoneMobileIcon, CloudIcon, ArrowPathIcon, CommandLineIcon, CheckCircleIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { motion, AnimatePresence } from 'framer-motion'
import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react'
import { FaLinkedin, FaGithub, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { db } from './firebase'
import { collection, addDoc, Timestamp } from 'firebase/firestore'

const NAV_ITEMS = [
  { id: 'home', href: '#home', label: 'Home' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'contact', href: '#contact', label: 'Contact' }
]

// Lazy load components for better performance
const ScrollProgress = lazy(() => import('./components/ScrollProgress'))

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isLoading, setIsLoading] = useState(true)
  const sectionRefs = {
    home: useRef(null),
    about: useRef(null),
    experience: useRef(null),
    skills: useRef(null),
    contact: useRef(null),
  }

  // Register service worker for PWA
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then(registration => {
            console.log('SW registered: ', registration)
          })
          .catch(registrationError => {
            console.log('SW registration failed: ', registrationError)
          })
      })
    }
  }, [])

  // Intersection Observer for active section detection
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -80% 0px',
      threshold: 0
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, observerOptions)

    // Observe all sections
    NAV_ITEMS.forEach(item => {
      const element = document.getElementById(item.id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  // Smooth scrolling for navigation links
  useEffect(() => {
    const handleNavClick = (e) => {
      const href = e.target.getAttribute('href')
      if (href?.startsWith('#')) {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          })
        }
      }
    }

    document.addEventListener('click', handleNavClick)
    return () => document.removeEventListener('click', handleNavClick)
  }, [])

  // Loading screen
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto mb-4"
          />
          <h2 className="text-xl font-semibold text-gray-700">Loading Portfolio...</h2>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <Suspense fallback={null}>
        <ScrollProgress />
      </Suspense>
      <Navbar activeSection={activeSection} />
      <main className="w-full">
        <div ref={sectionRefs.home}><HomeSection /></div>
        <div ref={sectionRefs.about}><AboutSection /></div>
        <div ref={sectionRefs.experience}><ExperienceSection /></div>
        <div ref={sectionRefs.skills}><SkillsSection /></div>
        <div ref={sectionRefs.contact}><ContactSection /></div>
      </main>
    </div>
  )
}

function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-lg' 
          : 'bg-white border-b border-gray-200 shadow-sm'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="w-full flex items-center justify-between py-4">
        {/* Logo - Far Left */}
        <motion.div 
          className="flex-shrink-0 pl-4 md:pl-8"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <motion.span 
            className="text-3xl font-bold tracking-tight text-blue-700 select-none cursor-pointer"
            whileHover={{ 
              scale: 1.05,
              textShadow: "0 0 8px rgba(59, 130, 246, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            role="banner"
            onClick={() => {
              document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            NS
          </motion.span>
        </motion.div>
        
        {/* Desktop Navigation - Far Right */}
        <motion.ul 
          className="hidden md:flex items-center space-x-2 text-base font-medium pr-4 md:pr-8" 
          role="menubar"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {NAV_ITEMS.map((item, index) => (
            <motion.li 
              key={item.href} 
              role="none"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              <a
                href={item.href}
                className={`relative px-5 py-2.5 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 text-gray-700 hover:text-blue-700 ${
                  item.id === 'home' 
                    ? 'hover:bg-transparent' 
                    : 'hover:bg-blue-50'
                } ${
                  activeSection === item.id && item.id !== 'home'
                    ? 'font-semibold text-blue-700 bg-blue-50 shadow-sm' 
                    : activeSection === item.id && item.id === 'home'
                    ? 'font-semibold text-blue-700'
                    : 'hover:shadow-sm'
                }`}
                role="menuitem"
                aria-current={activeSection === item.id ? 'page' : undefined}
              >
                <span className="relative z-10">{item.label}</span>
                {activeSection === item.id && item.id !== 'home' && (
                  <motion.div
                    className="absolute inset-0 bg-blue-100 rounded-lg"
                    layoutId="activeTab"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            </motion.li>
          ))}
        </motion.ul>

        {/* Mobile Menu Button - Far Right */}
        <motion.div 
          className="md:hidden flex-shrink-0 pr-4 md:pr-8"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.button 
            className="p-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 transition-colors" 
            onClick={() => setMenuOpen(v => !v)} 
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {menuOpen ? (
              <XMarkIcon className="w-6 h-6 text-blue-700" />
            ) : (
              <Bars3Icon className="w-6 h-6 text-blue-700" />
            )}
          </motion.button>
        </motion.div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg md:hidden"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <motion.ul 
                className="px-4 py-3 space-y-1"
                role="menubar"
                initial="closed"
                animate="open"
                exit="closed"
                variants={{
                  open: {
                    transition: {
                      staggerChildren: 0.1,
                      delayChildren: 0.1
                    }
                    
                  },
                  closed: {
                    transition: {
                      staggerChildren: 0.05,
                      staggerDirection: -1
                    }
                  }
                }}
              >
                {NAV_ITEMS.map((item, index) => (
                  <motion.li 
                    key={item.href}
                    role="none"
                    variants={{
                      open: { opacity: 1, x: 0 },
                      closed: { opacity: 0, x: -20 }
                    }}
                  >
                    <a
                      href={item.href}
                      className={`block px-4 py-3 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 text-gray-700 hover:text-blue-700 ${
                        item.id === 'home' 
                          ? 'hover:bg-transparent' 
                          : 'hover:bg-blue-50'
                      } ${
                        activeSection === item.id && item.id !== 'home'
                          ? 'font-semibold text-blue-700 bg-blue-50 shadow-sm' 
                          : activeSection === item.id && item.id === 'home'
                          ? 'font-semibold text-blue-700'
                          : 'hover:shadow-sm'
                      }`}
                      role="menuitem"
                      aria-current={activeSection === item.id ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

// Divider component for stylish section separation
function SectionDivider() {
  return (
    <div className="w-full flex justify-center my-0">
      <div className="h-1 w-32 bg-gradient-to-r from-blue-500 via-blue-400 to-blue-600 rounded-full opacity-70 my-8" />
    </div>
  )
}

function HomeSection() {
  return (
    <section
      id="home"
      className="w-full min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 relative bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden"
      role="banner"
    >
  {/* Blurred background shape (responsive sizes to avoid horizontal overflow on small screens) */}
  <div className="absolute -z-10 top-[-20%] sm:top-[-12%] md:top-[-10%] left-1/2 -translate-x-1/2 w-72 h-48 sm:w-96 sm:h-60 md:w-[600px] md:h-[400px] bg-purple-200 opacity-30 rounded-full blur-3xl" />
      {/* Profile Image with ring and shadow */}
      <div className="mb-8">
        <img
          src={NS}
          alt="Raghul N S profile"
          className="w-40 h-40 sm:w-52 sm:h-52 rounded-full object-cover border-4 border-white shadow-xl ring-4 ring-blue-300"
          loading="lazy"
        />
      </div>
      {/* Heading with animated emoji */}
      <h1 className="text-2xl sm:text-3xl font-light text-gray-700 mb-1 text-center flex items-center justify-center gap-2">
        Hi, I'm
        <span className="inline-block animate-wiggle origin-bottom"></span>
      </h1>
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-3 text-center tracking-tight drop-shadow-sm">
        <span className="bg-gradient-to-r from-blue-700 via-purple-600 to-blue-400 bg-clip-text text-transparent">Raghul N S</span>
      </h2>
      {/* Subtitle with icon */}
      <div className="flex items-center justify-center gap-2 text-lg sm:text-xl font-semibold text-purple-700 mb-4">
        <AcademicCapIcon className="w-6 h-6 text-purple-500" />
        Web Developer, KSR College of Engineering
      </div>
      {/* Short, impactful description */}
      <p className="w-full max-w-2xl text-gray-600 text-lg sm:text-xl font-medium leading-relaxed text-center mb-8">
        I craft beautiful, accessible web apps and love turning ideas into reality. Always learning, always building.
      </p>
      {/* Social Icons - minimal, outlined, larger */}
      <div className="flex flex-row items-center justify-center gap-6 mb-10">
        <a href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className="rounded-full border-2 border-gray-300 hover:border-blue-500 p-3 transition-all shadow-sm hover:shadow-md hover:-translate-y-1">
          <FaGithub className="w-7 h-7 text-gray-700 group-hover:text-blue-600" />
        </a>
        <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="rounded-full border-2 border-gray-300 hover:border-blue-500 p-3 transition-all shadow-sm hover:shadow-md hover:-translate-y-1">
          <FaLinkedin className="w-7 h-7 text-blue-700" />
        </a>
        <a href="mailto:your@email.com" aria-label="Email" title="Email" className="rounded-full border-2 border-gray-300 hover:border-green-500 p-3 transition-all shadow-sm hover:shadow-md hover:-translate-y-1">
          <EnvelopeIcon className="w-7 h-7 text-green-600" />
        </a>
        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp" className="rounded-full border-2 border-gray-300 hover:border-green-500 p-3 transition-all shadow-sm hover:shadow-md hover:-translate-y-1">
          <FaWhatsapp className="w-7 h-7 text-green-500" />
        </a>
      </div>
      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mb-2 w-full justify-center">
        <a
          href="#experience"
          className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow transition-colors text-lg gap-2"
        >
          See My Work
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 ml-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 12H6.75m0 0l4.5-4.5m-4.5 4.5l4.5 4.5" />
          </svg>
        </a>
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center justify-center px-8 py-3 border-2 border-blue-600 text-blue-700 font-bold rounded-full shadow-sm hover:bg-blue-50 transition-colors text-lg gap-2"
        >
          Download Resume
        </a>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" className="w-full py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-2 tracking-tight">About Me</h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">My journey from engineering to web development</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          {/* Left: Main Card - balanced size */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-lg p-12 mb-8 md:mb-0 border border-blue-100 flex flex-col gap-6 justify-center">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 text-center mb-2">From Engineering to Creative Web Solutions</h3>
            <p className="text-lg text-blue-700 font-semibold text-center mb-2">Passionate about building beautiful, user-focused web experiences.</p>
            <p className="text-gray-700 text-base">
              My journey began with a strong academic foundation in <span className="text-blue-600 font-semibold">Electrical and Electronics Engineering</span> at KSR College of Engineering, where I learned to approach problems analytically and creatively.
            </p>
            <p className="text-gray-700 text-base">
              Driven by curiosity, I became a <span className="text-purple-600 font-semibold">self-taught developer</span>, investing countless hours mastering modern front-end technologies like <span className="text-blue-700 font-semibold">HTML</span>, <span className="text-blue-700 font-semibold">CSS</span>, <span className="text-yellow-500 font-semibold">JavaScript</span>, and frameworks such as <span className="text-blue-700 font-semibold">React.js</span> and <span className="text-cyan-600 font-semibold">Tailwind CSS</span>.
            </p>
            <p className="text-gray-700 text-base">
              I specialize in crafting <span className="text-green-600 font-semibold">user-friendly, accessible web solutions</span> that not only meet client needs but also delight users. My ability to <span className="text-purple-600 font-semibold">think creatively</span> and my <span className="text-blue-600 font-semibold">attention to detail</span> ensure the delivery of high-quality, responsive designs.
            </p>
            <p className="text-gray-700 text-base">
              My mission is to bridge the gap between <span className="text-green-600 font-semibold">technical engineering knowledge</span> and creative web development, bringing a unique analytical perspective to every digital solution I create. I am eager to keep growing, contribute to innovative projects, and push the boundaries of modern web development.
            </p>
            <div className="flex flex-wrap gap-3 justify-center mt-2">
              <span className="px-4 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm border border-blue-100">HTML</span>
              <span className="px-4 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold text-sm border border-blue-100">CSS</span>
              <span className="px-4 py-1 rounded-full bg-yellow-50 text-yellow-700 font-semibold text-sm border border-yellow-100">JavaScript</span>
              <span className="px-4 py-1 rounded-full bg-cyan-50 text-cyan-700 font-semibold text-sm border border-cyan-100">React.js</span>
              <span className="px-4 py-1 rounded-full bg-purple-50 text-purple-700 font-semibold text-sm border border-purple-100">Tailwind CSS</span>
            </div>
          </div>
          {/* Right: Feature Cards Grid - balanced size */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {/* Card 1 */}
            <div className="relative bg-white/80 backdrop-blur rounded-2xl shadow-md border border-blue-100 flex flex-col items-center text-center p-7 transition-all duration-300 hover:shadow-blue-200 hover:-translate-y-1 group overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-t-2xl" />
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100/60 mb-3 mt-2 group-hover:shadow-lg transition-all">
                <AcademicCapIcon className="w-7 h-7 text-blue-500 group-hover:text-blue-700 transition-colors" />
              </div>
              <span className="font-bold text-gray-900 text-lg mb-1">Academic Excellence</span>
              <span className="text-gray-500 text-sm">EEE Student at KSR College of Engineering, graduating 2027</span>
            </div>
            {/* Card 2 */}
            <div className="relative bg-white/80 backdrop-blur rounded-2xl shadow-md border border-blue-100 flex flex-col items-center text-center p-7 transition-all duration-300 hover:shadow-blue-200 hover:-translate-y-1 group overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-t-2xl" />
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100/60 mb-3 mt-2 group-hover:shadow-lg transition-all">
                <CodeBracketIcon className="w-7 h-7 text-blue-500 group-hover:text-blue-700 transition-colors" />
              </div>
              <span className="font-bold text-gray-900 text-lg mb-1">Self-Taught Developer</span>
              <span className="text-gray-500 text-sm">Mastered modern web technologies through dedication</span>
            </div>
            {/* Card 3 */}
            <div className="relative bg-white/80 backdrop-blur rounded-2xl shadow-md border border-blue-100 flex flex-col items-center text-center p-7 transition-all duration-300 hover:shadow-blue-200 hover:-translate-y-1 group overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-t-2xl" />
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100/60 mb-3 mt-2 group-hover:shadow-lg transition-all">
                <SparklesIcon className="w-7 h-7 text-blue-500 group-hover:text-blue-700 transition-colors" />
              </div>
              <span className="font-bold text-gray-900 text-lg mb-1">Passionate Creator</span>
              <span className="text-gray-500 text-sm">Love building solutions that make a difference</span>
            </div>
            {/* Card 4 */}
            <div className="relative bg-white/80 backdrop-blur rounded-2xl shadow-md border border-blue-100 flex flex-col items-center text-center p-7 transition-all duration-300 hover:shadow-blue-200 hover:-translate-y-1 group overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-t-2xl" />
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100/60 mb-3 mt-2 group-hover:shadow-lg transition-all">
                <BoltIcon className="w-7 h-7 text-blue-500 group-hover:text-blue-700 transition-colors" />
              </div>
              <span className="font-bold text-gray-900 text-lg mb-1">Future-Focused</span>
              <span className="text-gray-500 text-sm">Aspiring to innovate in the IT industry</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceSection() {
  const projects = [
    {
      icon: (
        <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 18v-1a4 4 0 00-8 0v1" /><circle cx="12" cy="7" r="4" /></svg>
      ),
      title: 'Raghul Portfolio',
      org: 'Personal',
      year: '2024',
      description: 'A modern, responsive developer portfolio built with React, Vite, and Tailwind CSS. Features smooth scrolling, Framer Motion animations, and a clean professional design.',
      tags: ['React', 'Vite', 'Tailwind CSS']
    },
    {
      icon: (
        <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4" /></svg>
      ),
      title: 'SAVS Tech E-Commerce Website',
      org: 'SAVS Tech',
      year: '2024',
      description: 'A responsive e-commerce site with React, Vite, Firebase, user authentication, dynamic cart, and profile image selection. Deployed on Vercel.',
      tags: ['React', 'Firebase', 'Vercel']
    },
    {
      icon: (
        <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>
      ),
      title: 'Hostel Food Management System',
      org: 'KSR College',
      year: '2023',
      description: 'A full-stack web app to manage hostel food wastage using a dual attendance system, with Firebase for real-time data storage and authentication.',
      tags: ['React', 'Firebase', 'Full Stack']
    }
  ];

  return (
    <section
      id="experience"
      className="w-full py-20 bg-[#f8fafc]"
      role="region"
      aria-labelledby="experience-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2
            id="experience-title"
            className="text-4xl md:text-5xl font-black text-gray-900 mb-2 tracking-tight"
          >
            My Project Experience
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover my latest work showcasing creativity, technical skills, and problem-solving abilities
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center items-stretch">
          {projects.map((project, idx) => (
            <div
              key={project.title + idx}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 p-7 flex flex-col h-full border border-gray-100"
            >
              {/* Icon and Title */}
              <div className="flex items-center gap-2 mb-2">
                {project.icon}
                <span className="text-lg font-semibold text-blue-600">{project.title}</span>
              </div>
              {/* Organization and Year */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-gray-500 font-medium">{project.org}</span>
                <span className="text-xs bg-blue-100 text-blue-600 font-bold px-2 py-0.5 rounded ml-auto">{project.year}</span>
              </div>
              {/* Description */}
              <p className="text-gray-700 text-base mb-5 flex-1">
                {project.description}
              </p>
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const skills = [
    {
      title: "Frontend",
      icon: <CodeBracketIcon className="w-8 h-8 text-blue-600" />,
      border: "border-blue-200",
      items: [
        { name: "React", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "HTML/CSS", level: 90 },
        { name: "Tailwind CSS", level: 85 }
      ]
    },
    {
      title: "Backend",
      icon: <ServerIcon className="w-8 h-8 text-green-600" />,
      border: "border-green-200",
      items: [
        { name: "Node.js", level: 75 },
        { name: "Express.js", level: 70 },
      ]
    },
    {
      title: "Database",
      icon: <CubeIcon className="w-8 h-8 text-purple-600" />,
      border: "border-purple-200",
      items: [
        { name: "Firestore", level: 80 }
      ]
    },
    {
      title: "Tools",
      icon: <WrenchScrewdriverIcon className="w-8 h-8 text-orange-600" />,
      border: "border-orange-200",
      items: [
        { name: "Git", level: 80 },
        { name: "VS Code", level: 90 },
        { name: "Vite", level: 85 }
      ]
    },
    {
      title: "Soft Skills",
      icon: <SparklesIcon className="w-8 h-8 text-pink-600" />,
      border: "border-pink-200",
      items: [
        { name: "Problem Solving", level: 85 },
        { name: "Team Work", level: 90 },
        { name: "Communication", level: 85 }
      ]
    }
  ]

  const skillIcons = {
    "React": (
      <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
        <g>
          <ellipse fill="none" stroke="#61DAFB" strokeWidth="2" cx="16" cy="16" rx="11" ry="4.2"/>
          <ellipse fill="none" stroke="#61DAFB" strokeWidth="2" cx="16" cy="16" rx="4.2" ry="11" transform="rotate(60 16 16)"/>
          <ellipse fill="none" stroke="#61DAFB" strokeWidth="2" cx="16" cy="16" rx="4.2" ry="11" transform="rotate(120 16 16)"/>
          <circle fill="#61DAFB" cx="16" cy="16" r="2.5"/>
        </g>
      </svg>
    ),
    "JavaScript": (
      <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
        <path fill="#F7DF1E" d="M0 0h32v32H0V0z"/>
        <path d="M8.5 24.5l2.5-3.5c1.5 1.5 3 2.5 5.5 2.5 2.5 0 4-1 4-2.5s-1.5-2.5-4-3.5c-4-1.5-6.5-3.5-6.5-7 0-3.5 2.5-6 6.5-6 2 0 3.5.5 5 1.5l-2.5 3.5c-1-1-2-1.5-3.5-1.5-2 0-3 1-3 2.5s1 2.5 3.5 3.5c4 1.5 6.5 3.5 6.5 7 0 3.5-2.5 6-6.5 6-2 0-3.5-.5-5-1.5z"/>
      </svg>
    ),
    "HTML/CSS": (
      <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
        <path fill="#E44D26" d="M6.28 3L5.63 5.27H25.37L24.72 3H6.28zM25.37 7.27H5.63L6.28 9.54H24.72L25.37 7.27zM24.72 11.81H6.28L7.56 16.54H23.44L24.72 11.81zM23.44 18.81H7.56L8.84 23.54H22.16L23.44 18.81z"/>
        <path fill="#1572B6" d="M16 25.54l-4.16-1.27L11.44 20H8.84L9.56 24.27L16 26.54l6.44-2.27L23.16 20H20.56L20.16 24.27L16 25.54z"/>
      </svg>
    ),
    "Tailwind CSS": (
      <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
        <path fill="#06B6D4" d="M16 10c-4 0-6 2-8 6 2-2 4-2 6 0 2 2 4 2 6 0 2-2 4-2 6 0-2-4-4-6-8-6zm-8 8c-4 0-6 2-8 6 2-2 4-2 6 0 2 2 4 2 6 0 2-2 4-2 6 0-2-4-4-6-8-6z"/>
      </svg>
    ),
    "Node.js": (
      <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
        <path fill="#339933" d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2z"/>
        <path fill="#FFFFFF" d="M16 4c6.627 0 12 5.373 12 12s-5.373 12-12 12S4 22.627 4 16 9.373 4 16 4z"/>
        <path fill="#339933" d="M16 6c5.514 0 10 4.486 10 10s-4.486 10-10 10S6 21.514 6 16 10.486 6 16 6z"/>
        <path fill="#FFFFFF" d="M16 8c4.418 0 8 3.582 8 8s-3.582 8-8 8-8-3.582-8-8 3.582-8 8-8z"/>
        <path fill="#339933" d="M16 10c3.314 0 6 2.686 6 6s-2.686 6-6 6-6-2.686-6-6 2.686-6 6-6z"/>
        <path fill="#FFFFFF" d="M16 12c2.209 0 4 1.791 4 4s-1.791 4-4 4-4-1.791-4-4 1.791-4 4-4z"/>
        <path fill="#339933" d="M16 14c1.105 0 2 .895 2 2s-.895 2-2 2-2-.895-2-2 .895-2 2-2z"/>
      </svg>
    ),
    "Express.js": (
      <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
        <path fill="#000000" d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2z"/>
        <path fill="#FFFFFF" d="M16 4c6.627 0 12 5.373 12 12s-5.373 12-12 12S4 22.627 4 16 9.373 4 16 4z"/>
        <path fill="#000000" d="M16 6c5.514 0 10 4.486 10 10s-4.486 10-10 10S6 21.514 6 16 10.486 6 16 6z"/>
        <path fill="#FFFFFF" d="M16 8c4.418 0 8 3.582 8 8s-3.582 8-8 8-8-3.582-8-8 3.582-8 8-8z"/>
        <path fill="#000000" d="M16 10c3.314 0 6 2.686 6 6s-2.686 6-6 6-6-2.686-6-6 2.686-6 6-6z"/>
        <path fill="#FFFFFF" d="M16 12c2.209 0 4 1.791 4 4s-1.791 4-4 4-4-1.791-4-4 1.791-4 4-4z"/>
        <path fill="#000000" d="M16 14c1.105 0 2 .895 2 2s-.895 2-2 2-2-.895-2-2 .895-2 2-2z"/>
      </svg>
    ),
    "Firebase": (
      <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
        <path fill="#FFCA28" d="M16 2L4 24h24L16 2z"/>
        <path fill="#FFA000" d="M16 2L4 24h12L16 2z"/>
        <path fill="#FF6F00" d="M16 2L4 24h8L16 2z"/>
      </svg>
    ),
    "MongoDB": (
      <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
        <path fill="#47A248" d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2z"/>
        <path fill="#FFFFFF" d="M16 4c6.627 0 12 5.373 12 12s-5.373 12-12 12S4 22.627 4 16 9.373 4 16 4z"/>
        <path fill="#47A248" d="M16 6c5.514 0 10 4.486 10 10s-4.486 10-10 10S6 21.514 6 16 10.486 6 16 6z"/>
        <path fill="#FFFFFF" d="M16 8c4.418 0 8 3.582 8 8s-3.582 8-8 8-8-3.582-8-8 3.582-8 8-8z"/>
        <path fill="#47A248" d="M16 10c3.314 0 6 2.686 6 6s-2.686 6-6 6-6-2.686-6-6 2.686-6 6-6z"/>
        <path fill="#FFFFFF" d="M16 12c2.209 0 4 1.791 4 4s-1.791 4-4 4-4-1.791-4-4 1.791-4 4-4z"/>
        <path fill="#47A248" d="M16 14c1.105 0 2 .895 2 2s-.895 2-2 2-2-.895-2-2 .895-2 2-2z"/>
      </svg>
    ),
    "Firestore": (
      <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
        <path fill="#FFCA28" d="M16 2L4 24h24L16 2z"/>
        <path fill="#FFA000" d="M16 2L4 24h12L16 2z"/>
        <path fill="#FF6F00" d="M16 2L4 24h8L16 2z"/>
      </svg>
    ),
    "Git": (
      <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
        <path fill="#F05032" d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2z"/>
        <path fill="#FFFFFF" d="M16 4c6.627 0 12 5.373 12 12s-5.373 12-12 12S4 22.627 4 16 9.373 4 16 4z"/>
        <path fill="#F05032" d="M16 6c5.514 0 10 4.486 10 10s-4.486 10-10 10S6 21.514 6 16 10.486 6 16 6z"/>
        <path fill="#FFFFFF" d="M16 8c4.418 0 8 3.582 8 8s-3.582 8-8 8-8-3.582-8-8 3.582-8 8-8z"/>
        <path fill="#F05032" d="M16 10c3.314 0 6 2.686 6 6s-2.686 6-6 6-6-2.686-6-6 2.686-6 6-6z"/>
        <path fill="#FFFFFF" d="M16 12c2.209 0 4 1.791 4 4s-1.791 4-4 4-4-1.791-4-4 1.791-4 4-4z"/>
        <path fill="#F05032" d="M16 14c1.105 0 2 .895 2 2s-.895 2-2 2-2-.895-2-2 .895-2 2-2z"/>
      </svg>
    ),
    "VS Code": (
      <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
        <path fill="#007ACC" d="M29.09 6.86l-6.91-2.86c-.41-.17-.88-.07-1.18.25l-13.5 13.5c-.31.31-.31.82 0 1.13l13.5 13.5c.3.31.77.41 1.18.25l6.91-2.86c.34-.14.56-.47.56-.84V7.7c0-.37-.22-.7-.56-.84z"/>
      </svg>
    ),
    "Vite": (
      <svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
        <defs>
          <linearGradient id="viteg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#41D1FF"/>
            <stop offset="100%" stopColor="#BD34FE"/>
          </linearGradient>
        </defs>
        <path d="M16 2L2 30h28L16 2z" fill="url(#viteg)"/>
        <path d="M16 8l8 16H8l8-16z" fill="#FFD62E"/>
      </svg>
    ),
    "Problem Solving": (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path fill="#6366F1" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
    ),
    "Team Work": (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path fill="#10B981" d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H17c-.8 0-1.54.37-2.01 1l-1.99 2.5V18h-2v-8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5V18h2z"/>
        <path fill="#10B981" d="M8 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 10.54 8H9c-.8 0-1.54.37-2.01 1L5 11.5V18H3v-8.5c0-.83.67-1.5 1.5-1.5S6 8.67 6 9.5V18h2z"/>
      </svg>
    ),
    "Communication": (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path fill="#3B82F6" d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
      </svg>
    )
  }

  return (
    <motion.section 
      id="skills" 
      initial={{ opacity: 0, y: 40 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }} 
      transition={{ duration: 0.7 }} 
      className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50"
      role="region"
      aria-labelledby="skills-title"
    >
      <motion.div 
        className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8 lg:p-10 w-full max-w-7xl"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2 
          id="skills-title"
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-8 sm:mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Skills
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
          {skills.map((group, i) => (
            <motion.article
              key={group.title}
              className={`bg-white/80 backdrop-blur-sm border-2 ${group.border} rounded-2xl shadow-md p-4 sm:p-6 flex flex-col items-center transition-transform hover:shadow-xl hover:-translate-y-2 hover:border-blue-400 hover:bg-white/90`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              role="article"
            >
              <div className="mb-3" aria-hidden="true">{group.icon}</div>
              <h3 className="text-lg sm:text-xl font-bold mb-3 text-gray-800 tracking-wide text-center">{group.title}</h3>
              <ul className="flex flex-wrap gap-2 sm:gap-3 justify-center" role="list">
                {group.items.map((item) => (
                  <motion.li
                    key={item.name}
                    className="flex items-center gap-2 text-gray-700 font-medium bg-white/60 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-full shadow-sm text-sm sm:text-base"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    role="listitem"
                  >
                    <span aria-hidden="true">{skillIcons[item.name] || <span className="inline-block w-3 h-3 rounded-full bg-gray-300"></span>}</span>
                    {item.name}
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setError('')

    if (form.name && form.email && form.message) {
      try {
        await addDoc(collection(db, 'contacts'), {
          name: form.name,
          email: form.email,
          message: form.message,
          created: Timestamp.now()
        })
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } catch (err) {
        setError('Failed to send message. Please try again.')
        setStatus('idle')
      }
    } else {
      setError('Please fill in all fields')
      setStatus('idle')
    }
  }

  return (
    <motion.section 
      id="contact" 
      initial={{ opacity: 0, y: 40 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }} 
      transition={{ duration: 0.7 }} 
      className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-white via-blue-50 to-white"
      role="region"
      aria-labelledby="contact-title"
    >
      <motion.div 
        className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8 lg:p-10 w-full max-w-5xl"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2 
          id="contact-title"
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-8 sm:mb-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Contact
        </motion.h2>
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-10">
          {/* Left: Contact Info & Socials */}
          <motion.address 
            className="flex-1 flex flex-col gap-6 justify-center not-italic"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex flex-col gap-0 divide-y divide-blue-100 bg-white/60 rounded-xl shadow-sm">
              <motion.div className="flex items-center gap-4 px-4 py-4" whileHover={{ x: 5 }}>
                <span className="bg-[#0077B5] text-white rounded-full p-2 flex-shrink-0" aria-hidden="true"><EnvelopeIcon className="w-6 h-6" /></span>
                <div className="flex items-center min-w-0 w-full">
                  <div className="font-semibold text-gray-900 leading-tight w-24 sm:w-28 md:w-32 flex-shrink-0 text-left">Email</div>
                  <a href="mailto:raghulpravee799@gmail.com" className="text-gray-600 text-sm hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 rounded truncate text-left w-full">raghulpravee799@gmail.com</a>
                </div>
              </motion.div>
              <motion.div className="flex items-center gap-4 px-4 py-4" whileHover={{ x: 5 }}>
                <span className="bg-[#25D366] text-white rounded-full p-2 flex-shrink-0" aria-hidden="true"><PhoneIcon className="w-6 h-6" /></span>
                <div className="flex items-center min-w-0 w-full">
                  <div className="font-semibold text-gray-900 leading-tight w-24 sm:w-28 md:w-32 flex-shrink-0 text-left">Phone</div>
                  <a href="tel:+918190962836" className="text-gray-600 text-sm hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 rounded truncate text-left w-full">+91 8190962836</a>
                </div>
              </motion.div>
              <motion.div className="flex items-center gap-4 px-4 py-4" whileHover={{ x: 5 }}>
                <span className="bg-[#EA4335] text-white rounded-full p-2 flex-shrink-0" aria-hidden="true"><MapPinIcon className="w-6 h-6" /></span>
                <div className="flex items-center min-w-0 w-full">
                  <div className="font-semibold text-gray-900 leading-tight w-24 sm:w-28 md:w-32 flex-shrink-0 text-left">Location</div>
                  <div className="text-gray-600 text-sm truncate text-left w-full">Erode, Tamil Nadu, India</div>
                </div>
              </motion.div>
            </div>
            <motion.div 
              className="flex gap-4 mt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              role="list"
              aria-label="Social media links"
            >
              <a
                href="https://www.linkedin.com/in/raghul-n-s-2044b128b/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:text-blue-800 text-3xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 rounded transition-colors"
                aria-label="LinkedIn"
                role="listitem"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com/Raghul799"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-800 hover:text-black text-3xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 rounded transition-colors"
                aria-label="GitHub"
                role="listitem"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.instagram.com/n.s.raghul?utm_source=qr&igsh=anVjZzVzdDdoYmdq"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-600 hover:text-pink-700 text-3xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 rounded transition-colors"
                aria-label="Instagram"
                role="listitem"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/918190962836?text=Hi Raghul N S"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-500 hover:text-green-600 text-3xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 rounded transition-colors"
                aria-label="WhatsApp"
                role="listitem"
              >
                <FaWhatsapp />
              </a>
            </motion.div>
          </motion.address>
          {/* Right: Contact Form */}
          <motion.form 
            className="flex-1 bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 flex flex-col gap-4 shadow-md" 
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            noValidate
          >
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Send me a message</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="sr-only">Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name" 
                  placeholder="Your name" 
                  className="w-full px-4 py-2 rounded border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 transition-all duration-200" 
                  value={form.name} 
                  onChange={handleChange} 
                  required 
                  aria-required="true"
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input 
                  type="email" 
                  id="email"
                  name="email" 
                  placeholder="your.email@example.com" 
                  className="w-full px-4 py-2 rounded border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 transition-all duration-200" 
                  value={form.email} 
                  onChange={handleChange} 
                  required 
                  aria-required="true"
                />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Message</label>
                <textarea 
                  id="message"
                  name="message" 
                  placeholder="Your message here..." 
                  rows={4} 
                  className="w-full px-4 py-2 rounded border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 transition-all duration-200 resize-none" 
                  value={form.message} 
                  onChange={handleChange} 
                  required 
                  aria-required="true"
                />
              </div>
            </div>
            {error && <motion.div className="text-red-500 text-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="alert">{error}</motion.div>}
            {status === 'sent' && <motion.div className="text-green-600 text-sm font-semibold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="alert">Message sent!</motion.div>}
            <motion.button 
              type="submit" 
              disabled={status==='sending'} 
              className="mt-2 py-2 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold text-base sm:text-lg shadow hover:from-blue-600 hover:to-blue-800 transition-all disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              aria-describedby={error ? "error-message" : status === 'sent' ? "success-message" : undefined}
            >
              {status==='sending' ? 'Sending...' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </motion.div>
    </motion.section>
  )
}

export default App
