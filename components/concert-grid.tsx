import { Concert } from '@/lib/concerts'
import { ConcertCard } from './concert-card'

interface ConcertGridProps {
  concerts: Concert[]
}

export function ConcertGrid({ concerts }: ConcertGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {concerts.map((concert) => (
        <ConcertCard key={concert.id} concert={concert} />
      ))}
    </div>
  )
}
