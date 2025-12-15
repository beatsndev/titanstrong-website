import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from './ui/Button'
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const isActive = (path: string) => location.pathname === path
  const navLinks = [
    {
      name: 'Home',
      path: '/',
    },
    {
      name: 'About Us',
      path: '/about',
    },
    {
      name: 'Contact',
      path: '/contact',
    },
  ]
  return (
    <nav className="bg-gradient-to-r from-black via-black to-gray-900 text-white sticky top-0 z-50 border-b-4 border-cyan-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-28">
          <div className="flex items-center">
            <Link
              to="/"
              className="flex-shrink-0 flex items-center gap-3 group"
            >
              <img
                src="https://cdn.magicpatterns.com/uploads/vaxC5gSqwpQ9rETcgzFqf4/TitanStrongConst_cropped.png"
                alt="TitanStrong Construction Logo"
                className="h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-bold uppercase tracking-wider hover:text-cyan-500 transition-colors ${isActive(link.path) ? 'text-cyan-500' : 'text-white'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact">
              <Button variant="primary" size="sm" className="ml-4">
                <Phone className="w-4 h-4 mr-2" />
                Get a Quote
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-cyan-500 focus:outline-none"
            >
              {isOpen ? (
                <X className="h-8 w-8" />
              ) : (
                <Menu className="h-8 w-8" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-4 rounded-md text-base font-bold uppercase tracking-wider ${isActive(link.path) ? 'bg-gray-800 text-cyan-500' : 'text-white hover:bg-gray-800 hover:text-cyan-500'}`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 pb-2">
              <Link to="/contact" onClick={() => setIsOpen(false)}>
                <Button variant="primary" className="w-full justify-center">
                  Get a Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}