import { useState, useEffect, type JSX } from 'react'
import type { NavLink } from '../types'
import logo from "../assets/images/illustration/Logo.png"

const navLinks: NavLink[] = [
  { label: 'home', href: '#about' },
  { label: 'about', href: '#about' },
  { label: 'portfolio', href: '#portfolio' },
  { label: 'services', href: '#services' },
  { label: 'project', href: '#project' },
  { label: 'contact', href: '#contact' },
]

interface NavbarProps {
  onAudioPlay: () => void
}

export default function Navbar({ onAudioPlay }: NavbarProps): JSX.Element {
  const [scrolled, setScrolled] = useState<boolean>(false)
  const [mobileOpen, setMobileOpen] = useState<boolean>(false)

  useEffect(() => {
    const handleScroll = (): void => setScrolled(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (): void => {
    onAudioPlay()
    setMobileOpen(false)
  }

  return (
    <>
      {/* Fixed scroll navbar */}
      <div className={`nav-bar-fixed w-full ${scrolled ? 'visible' : ''}`}>
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between">
            <div className="logo mr-3">
              <a href="#about" className="inline-block">
                <img src={logo} alt="Logo" className="header-logo" />
              </a>
            </div>
            <div className="hidden md:inline-block mr-4">
              <a href="#" className="header-mail">manojrpatil1000@gmail.com</a>
            </div>
            <div className="hidden lg:inline-block ml-auto header-menu-list">
              <ul className="p-0 m-0 flex">
                {navLinks.map((link, i) => (
                  <li key={i} className="list-none">
                    <a
                      href={link.href}
                      onClick={onAudioPlay}
                      className={`menu-list-anchor ${i === 0 ? 'active-anchor' : 'hover-anchor'}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="header-button-div hidden xl:block">
              <a href="#contact" className="header-btn no-underline" onClick={onAudioPlay}>
                Connect with me!
              </a>
            </div>
            <div className="ml-4 lg:hidden">
              <i
                className="fa-solid fa-bars menu-icon"
                onClick={() => setMobileOpen((o) => !o)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <ul className="p-0 m-0">
          {navLinks.map((link, i) => (
            <li key={i} className="list-none mobile-nav-li">
              <a href={link.href} onClick={handleNavClick}>
                {link.label.charAt(0).toUpperCase() + link.label.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
