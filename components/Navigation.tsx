'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gradient">BB Collections</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-accent-gold transition-colors">
              Home
            </Link>
            <Link href="/gallery" className="text-gray-300 hover:text-accent-gold transition-colors">
              Gallery
            </Link>
            <Link href="/#leadership" className="text-gray-300 hover:text-accent-gold transition-colors">
              Leadership
            </Link>
            <Link href="/#reviews" className="text-gray-300 hover:text-accent-gold transition-colors">
              Reviews
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-accent-gold"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-accent-gold transition-colors"
              >
                Home
              </Link>
              <Link
                href="/gallery"
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-accent-gold transition-colors"
              >
                Gallery
              </Link>
              <Link
                href="/#leadership"
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-accent-gold transition-colors"
              >
                Leadership
              </Link>
              <Link
                href="/#reviews"
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-accent-gold transition-colors"
              >
                Reviews
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}