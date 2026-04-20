'use client'

import { useState, useMemo } from 'react'
import { Navbar } from '@/components/navbar'
import { SearchAndFilter } from '@/components/search-and-filter'
import { ConcertGrid } from '@/components/concert-grid'
import { concerts } from '@/lib/concerts'

export default function ConcertsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<'all' | 'this-week' | 'this-month' | 'by-city'>('all')

  const filteredConcerts = useMemo(() => {
    let filtered = concerts

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (concert) =>
          concert.artist.toLowerCase().includes(query) ||
          concert.venue.toLowerCase().includes(query)
      )
    }

    // Filter by date/category
    // For demo purposes, we'll keep all visible with filter selection
    // In a real app, this would filter by actual dates
    switch (activeFilter) {
      case 'this-week':
        // Would filter concerts within this week
        break
      case 'this-month':
        // Would filter concerts within this month
        break
      case 'by-city':
        // Would group/filter by city
        break
      case 'all':
      default:
        // Show all
        break
    }

    return filtered
  }, [searchQuery, activeFilter])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-black text-foreground mb-2">
            Jelajahi Konser
          </h1>
          <p className="text-zinc-400">
            Temukan dan pesan tiket konser favoritmu dari ribuan pilihan
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-10">
          <SearchAndFilter onSearch={setSearchQuery} onFilter={setActiveFilter} />
        </div>

        {/* Concert Grid */}
        {filteredConcerts.length > 0 ? (
          <ConcertGrid concerts={filteredConcerts} />
        ) : (
          <div className="text-center py-16">
            <p className="text-zinc-400 text-lg">
              Tidak ada konser yang sesuai dengan pencarian Anda.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
