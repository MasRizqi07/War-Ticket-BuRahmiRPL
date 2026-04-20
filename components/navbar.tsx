'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-800/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl font-black tracking-tighter text-amber-400">WAR TICKET</div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link href="/concerts" className="text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors">
              Konser
            </Link>
            <Link href="/my-tickets" className="text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors">
              Tiket Saya
            </Link>
          </div>

          {/* Right section - Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="pulse-dot">
                <div className="h-2 w-2 rounded-full bg-amber-400"></div>
              </div>
              <span className="text-xs font-mono font-semibold text-amber-400">LIVE</span>
            </div>
            <Button
              variant="outline"
              className="border-amber-400/50 text-amber-400 hover:bg-amber-400/10"
            >
              Masuk
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="pulse-dot">
                <div className="h-1.5 w-1.5 rounded-full bg-amber-400"></div>
              </div>
              <span className="text-xs font-mono font-semibold text-amber-400">LIVE</span>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-300 hover:text-amber-400 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-zinc-800/50 py-4 space-y-3">
            <Link
              href="/concerts"
              className="block text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors px-4 py-2"
              onClick={() => setIsOpen(false)}
            >
              Konser
            </Link>
            <Link
              href="/my-tickets"
              className="block text-sm font-medium text-zinc-300 hover:text-amber-400 transition-colors px-4 py-2"
              onClick={() => setIsOpen(false)}
            >
              Tiket Saya
            </Link>
            <Button
              variant="outline"
              className="w-full mx-4 border-amber-400/50 text-amber-400 hover:bg-amber-400/10"
            >
              Masuk
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
