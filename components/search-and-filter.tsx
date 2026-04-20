'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

type FilterType = 'all' | 'this-week' | 'this-month' | 'by-city'

interface SearchAndFilterProps {
  onSearch: (query: string) => void
  onFilter: (filter: FilterType) => void
}

export function SearchAndFilter({ onSearch, onFilter }: SearchAndFilterProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')

  const handleFilterClick = (filter: FilterType) => {
    setActiveFilter(filter)
    onFilter(filter)
  }

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-500 pointer-events-none" size={20} />
        <Input
          placeholder="Cari artis, venue, atau kota..."
          className="pl-10 bg-zinc-900/50 border-zinc-700/50 text-foreground placeholder:text-zinc-500 rounded-xl focus:border-amber-500/50"
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all' as FilterType, label: 'Semua' },
          { id: 'this-week' as FilterType, label: 'Minggu Ini' },
          { id: 'this-month' as FilterType, label: 'Bulan Ini' },
          { id: 'by-city' as FilterType, label: 'Kota' },
        ].map((filter) => (
          <button
            key={filter.id}
            onClick={() => handleFilterClick(filter.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              activeFilter === filter.id
                ? 'bg-amber-400/20 text-amber-400 border border-amber-500/50'
                : 'bg-zinc-900/50 text-zinc-400 border border-zinc-700/50 hover:border-zinc-600/50'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  )
}
