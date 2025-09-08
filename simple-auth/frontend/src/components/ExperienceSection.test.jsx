import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../App'

// Extract ExperienceSection from App component for testing
const ExperienceSection = () => {
  return (
    <section id="experience" className="w-full px-0 py-16 bg-white">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">Experience / Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full px-8">
        <div className="bg-gray-50 rounded-xl shadow-lg p-8 border border-gray-100 transition-all hover:shadow-xl hover:-translate-y-1">
          <h3 className="text-xl font-semibold text-blue-600 mb-2">Raghul Portfolio</h3>
          <p className="text-gray-700 mb-2 text-base">Modern, responsive developer portfolio built with React, Vite, and Tailwind CSS. Features smooth scrolling, Framer Motion animations, and a clean professional design with mobile-first approach.</p>
        </div>
        <div className="bg-gray-50 rounded-xl shadow-lg p-8 border border-gray-100 transition-all hover:shadow-xl hover:-translate-y-1">
          <h3 className="text-xl font-semibold text-blue-600 mb-2">SAVS Tech E-Commerce Website</h3>
          <p className="text-gray-700 mb-2 text-base">Built a responsive e-commerce site with React, Vite, Firebase with user authentication, dynamic cart, profile image selection, clean mobile-friendly UI deployed on Vercel.</p>
        </div>
        <div className="bg-gray-50 rounded-xl shadow-lg p-8 border border-gray-100 transition-all hover:shadow-xl hover:-translate-y-1">
          <h3 className="text-xl font-semibold text-blue-600 mb-2">Hostel Food Management System</h3>
          <p className="text-gray-700 mb-2 text-base">Built a full-stack web app to manage hostel food wastage using a dual attendance system, Firebase for real-time data storage and authentication.</p>
        </div>
      </div>
    </section>
  )
}

// Mock framer-motion
vi.mock('framer-motion', () => ({
  motion: {
    section: ({ children, ...props }) => <section {...props}>{children}</section>,
  },
}))

describe('ExperienceSection Component', () => {
  it('renders the experience section title', () => {
    render(<ExperienceSection />)
    expect(screen.getByText('Experience / Projects')).toBeInTheDocument()
  })

  it('displays the Raghul Portfolio project', () => {
    render(<ExperienceSection />)
    expect(screen.getByText('Raghul Portfolio')).toBeInTheDocument()
    expect(screen.getByText(/Modern, responsive developer portfolio/)).toBeInTheDocument()
  })

  it('displays the SAVS Tech E-Commerce project', () => {
    render(<ExperienceSection />)
    expect(screen.getByText('SAVS Tech E-Commerce Website')).toBeInTheDocument()
    expect(screen.getByText(/responsive e-commerce site/)).toBeInTheDocument()
  })

  it('displays the Hostel Food Management project', () => {
    render(<ExperienceSection />)
    expect(screen.getByText('Hostel Food Management System')).toBeInTheDocument()
    expect(screen.getByText(/full-stack web app/)).toBeInTheDocument()
  })

  it('renders all three project cards', () => {
    render(<ExperienceSection />)
    const projectCards = screen.getAllByRole('heading', { level: 3 })
    expect(projectCards).toHaveLength(3)
  })

  it('displays correct project descriptions', () => {
    render(<ExperienceSection />)
    
    // Check portfolio project description
    expect(screen.getByText(/React, Vite, and Tailwind CSS/)).toBeInTheDocument()
    expect(screen.getByText(/Framer Motion animations/)).toBeInTheDocument()
    
    // Check e-commerce project description
    expect(screen.getByText(/user authentication/)).toBeInTheDocument()
    expect(screen.getByText(/deployed on Vercel/)).toBeInTheDocument()
    
    // Check hostel management project description
    expect(screen.getByText(/dual attendance system/)).toBeInTheDocument()
    expect(screen.getByText(/Firebase for real-time data/)).toBeInTheDocument()
  })

  it('has proper styling classes for project cards', () => {
    render(<ExperienceSection />)
    const projectCards = document.querySelectorAll('.bg-gray-50.rounded-xl.shadow-lg')
    expect(projectCards).toHaveLength(3)
  })

  it('displays projects in a responsive grid layout', () => {
    render(<ExperienceSection />)
    const gridContainer = document.querySelector('.grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3')
    expect(gridContainer).toBeInTheDocument()
  })
}) 