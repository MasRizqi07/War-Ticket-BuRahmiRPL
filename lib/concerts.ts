export type TicketTier = {
  id: string
  category: string
  price: number
  available: number
  total: number
}

export type Concert = {
  id: string
  artist: string
  venue: string
  date: string
  imageGradient: string
  priceMin: number
  priceMax: number
  availability: 'available' | 'selling-fast' | 'sold-out'
  ticketsSold: number
  totalTickets: number
  tiers: TicketTier[]
}

export const concerts: Concert[] = [
  {
    id: 'coldplay-2024',
    artist: 'Coldplay',
    venue: 'Gelora Bung Karno, Jakarta',
    date: '22 Juni 2024',
    imageGradient: 'from-blue-600 to-purple-600',
    priceMin: 750000,
    priceMax: 5500000,
    availability: 'selling-fast',
    ticketsSold: 8500,
    totalTickets: 10000,
    tiers: [
      { id: 'cat1', category: 'CAT 1', price: 1850000, available: 200, total: 1000 },
      { id: 'cat2', category: 'CAT 2', price: 1200000, available: 500, total: 2000 },
      { id: 'festival', category: 'Festival', price: 750000, available: 300, total: 4000 },
    ],
  },
  {
    id: 'blackpink-2024',
    artist: 'BLACKPINK',
    venue: 'Istora Senayan, Jakarta',
    date: '15 Juli 2024',
    imageGradient: 'from-pink-600 to-rose-600',
    priceMin: 850000,
    priceMax: 6500000,
    availability: 'sold-out',
    ticketsSold: 12000,
    totalTickets: 12000,
    tiers: [
      { id: 'cat1', category: 'CAT 1', price: 2150000, available: 0, total: 1200 },
      { id: 'cat2', category: 'CAT 2', price: 1400000, available: 0, total: 2500 },
      { id: 'festival', category: 'Festival', price: 850000, available: 0, total: 4800 },
    ],
  },
  {
    id: 'dewa-19-2024',
    artist: 'Dewa 19',
    venue: 'Allianz Stadium, Jakarta',
    date: '5 Agustus 2024',
    imageGradient: 'from-orange-600 to-red-600',
    priceMin: 350000,
    priceMax: 1500000,
    availability: 'available',
    ticketsSold: 3200,
    totalTickets: 8000,
    tiers: [
      { id: 'cat1', category: 'CAT 1', price: 850000, available: 800, total: 1500 },
      { id: 'cat2', category: 'CAT 2', price: 550000, available: 1200, total: 2500 },
      { id: 'festival', category: 'Festival', price: 350000, available: 2000, total: 4000 },
    ],
  },
  {
    id: 'pamungkas-2024',
    artist: 'Pamungkas',
    venue: 'Mainstage Festival, Bandung',
    date: '12 Agustus 2024',
    imageGradient: 'from-cyan-600 to-blue-600',
    priceMin: 250000,
    priceMax: 750000,
    availability: 'available',
    ticketsSold: 1200,
    totalTickets: 5000,
    tiers: [
      { id: 'cat1', category: 'CAT 1', price: 550000, available: 350, total: 800 },
      { id: 'cat2', category: 'CAT 2', price: 350000, available: 600, total: 1200 },
      { id: 'festival', category: 'Festival', price: 250000, available: 2000, total: 3000 },
    ],
  },
  {
    id: 'rich-brian-2024',
    artist: 'Rich Brian',
    venue: 'Kota Tua Jakarta, Jakarta',
    date: '19 Agustus 2024',
    imageGradient: 'from-violet-600 to-purple-600',
    priceMin: 400000,
    priceMax: 1800000,
    availability: 'selling-fast',
    ticketsSold: 4500,
    totalTickets: 6000,
    tiers: [
      { id: 'cat1', category: 'CAT 1', price: 1300000, available: 100, total: 800 },
      { id: 'cat2', category: 'CAT 2', price: 800000, available: 250, total: 1500 },
      { id: 'festival', category: 'Festival', price: 400000, available: 150, total: 3700 },
    ],
  },
  {
    id: 'tulus-2024',
    artist: 'Tulus',
    venue: 'Balai Kartini, Jakarta',
    date: '26 Agustus 2024',
    imageGradient: 'from-emerald-600 to-teal-600',
    priceMin: 300000,
    priceMax: 1200000,
    availability: 'available',
    ticketsSold: 2100,
    totalTickets: 7000,
    tiers: [
      { id: 'cat1', category: 'CAT 1', price: 750000, available: 1000, total: 1500 },
      { id: 'cat2', category: 'CAT 2', price: 500000, available: 1500, total: 2500 },
      { id: 'festival', category: 'Festival', price: 300000, available: 2000, total: 3000 },
    ],
  },
]

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export const getAvailabilityLabel = (availability: Concert['availability']): string => {
  const labels = {
    available: 'Tersedia',
    'selling-fast': 'Terbatas',
    'sold-out': 'Terjual Habis',
  }
  return labels[availability]
}

export const getAvailabilityColor = (availability: Concert['availability']): string => {
  const colors = {
    available: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    'selling-fast': 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    'sold-out': 'bg-red-500/20 text-red-300 border-red-500/30',
  }
  return colors[availability]
}

export const getConcertById = (id: string): Concert | undefined => {
  return concerts.find((concert) => concert.id === id)
}
