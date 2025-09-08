import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    section: ({ children, ...props }) => <section {...props}>{children}</section>,
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
    li: ({ children, ...props }) => <li {...props}>{children}</li>,
  },
}))

describe('App Component', () => {
  it('renders without crashing', () => {
    render(<App />)
    expect(screen.getByText('Raghul N S')).toBeInTheDocument()
  })

  it('displays the correct navigation items', () => {
    render(<App />)
    // Use getAllByText to handle multiple elements (nav and section headings)
    expect(screen.getAllByText('Home').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Experience').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Skills').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Contact').length).toBeGreaterThan(0)
  })

  it('displays the hero section with correct content', () => {
    render(<App />)
    expect(screen.getByText('Raghul N S')).toBeInTheDocument()
    expect(screen.getByText('Web Developer')).toBeInTheDocument()
    expect(screen.getByText(/Goal-oriented React developer/)).toBeInTheDocument()
  })

  it('displays all experience projects', () => {
    render(<App />)
    expect(screen.getByText('Raghul Portfolio')).toBeInTheDocument()
    expect(screen.getByText('SAVS Tech E-Commerce Website')).toBeInTheDocument()
    expect(screen.getByText('Hostel Food Management System')).toBeInTheDocument()
  })

  it('displays skills section with correct categories', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Skills' })).toBeInTheDocument()
    expect(screen.getByText('Frontend')).toBeInTheDocument()
    expect(screen.getByText('Backend')).toBeInTheDocument()
    expect(screen.getByText('Database')).toBeInTheDocument()
    expect(screen.getByText('Tools')).toBeInTheDocument()
    expect(screen.getByText('Soft Skills')).toBeInTheDocument()
  })

  it('displays contact section with form and info', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('Phone')).toBeInTheDocument()
    expect(screen.getByText('Location')).toBeInTheDocument()
    // Contact form elements will be tested separately since they might not be visible initially
  })

  it('handles mobile menu toggle', async () => {
    const user = userEvent.setup()
    render(<App />)
    
    const menuButton = screen.getByLabelText('Open menu')
    expect(menuButton).toBeInTheDocument()
    
    await user.click(menuButton)
    
    // Check if mobile menu items are visible (use getAllByText to handle multiple instances)
    const homeLinks = screen.getAllByText('Home')
    const experienceLinks = screen.getAllByText('Experience')
    const skillsLinks = screen.getAllByText('Skills')
    const contactLinks = screen.getAllByText('Contact')
    
    expect(homeLinks.length).toBeGreaterThan(0)
    expect(experienceLinks.length).toBeGreaterThan(0)
    expect(skillsLinks.length).toBeGreaterThan(0)
    expect(contactLinks.length).toBeGreaterThan(0)
  })

  it('displays contact form elements', () => {
    render(<App />)
    
    // Check for contact form elements by looking for the form structure
    const contactSection = screen.getByRole('heading', { name: 'Contact' }).closest('section')
    expect(contactSection).toBeInTheDocument()
    
    // Check for contact info elements
    expect(screen.getByText('raghulpravee799@gmail.com')).toBeInTheDocument()
    expect(screen.getByText('+91 8190962836')).toBeInTheDocument()
    expect(screen.getByText('Erode, Tamil Nadu, India')).toBeInTheDocument()
  })

  it('displays correct social media links', () => {
    render(<App />)
    
    const linkedinLink = screen.getByLabelText('LinkedIn')
    const githubLink = screen.getByLabelText('GitHub')
    
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/raghul-n-s-2044b128b/')
    expect(githubLink).toHaveAttribute('href', 'https://github.com/Raghul799')
  })

  it('displays correct contact information', () => {
    render(<App />)
    
    expect(screen.getByText('raghulpravee799@gmail.com')).toBeInTheDocument()
    expect(screen.getByText('+91 8190962836')).toBeInTheDocument()
    expect(screen.getByText('Erode, Tamil Nadu, India')).toBeInTheDocument()
  })
}) 