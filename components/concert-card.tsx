import { Concert, formatCurrency, getAvailabilityLabel, getAvailabilityColor } from '@/lib/concerts'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

interface ConcertCardProps {
  concert: Concert
}

export function ConcertCard({ concert }: ConcertCardProps) {
  return (
    <Link href={`/concerts/${concert.id}`}>
      <div className="group cursor-pointer h-full flex flex-col rounded-2xl border border-zinc-700/50 hover:border-amber-500/30 transition-all duration-300 overflow-hidden hover:shadow-xl hover:shadow-amber-500/5 bg-card">
        {/* Image/Poster Placeholder */}
        <div className={`relative h-40 sm:h-48 bg-gradient-to-br ${concert.imageGradient} overflow-hidden`}>
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-sm font-mono text-white/80 mb-2">Poster</div>
              <div className="text-xs text-white/60 font-medium">{concert.artist}</div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 sm:p-5 flex flex-col">
          {/* Artist and Venue */}
          <div className="mb-3">
            <h3 className="text-base sm:text-lg font-black text-foreground mb-1 line-clamp-1">
              {concert.artist}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2">
              {concert.venue}
            </p>
          </div>

          {/* Date */}
          <div className="mb-4">
            <p className="text-xs font-mono text-zinc-500">
              {concert.date}
            </p>
          </div>

          {/* Price Range */}
          <div className="mb-4 pb-4 border-b border-zinc-700/50">
            <div className="text-xs text-zinc-500 mb-1">Harga</div>
            <p className="text-sm sm:text-base font-semibold text-amber-400">
              {formatCurrency(concert.priceMin)} – {formatCurrency(concert.priceMax)}
            </p>
          </div>

          {/* Availability Badge */}
          <div className="mt-auto flex items-center justify-between">
            <span className={`inline-flex items-center px-3 py-1.5 rounded-lg border text-xs font-medium ${getAvailabilityColor(concert.availability)}`}>
              {getAvailabilityLabel(concert.availability)}
            </span>
            <div className="text-zinc-400 group-hover:text-amber-400 transition-colors">
              <ChevronRight size={18} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
