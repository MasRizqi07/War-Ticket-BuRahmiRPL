import { getConcertById } from '@/lib/concerts'
import { TicketTierCard } from '@/components/ticket-tier-card'
import { Navbar } from '@/components/navbar'
import { notFound } from 'next/navigation'

interface ConcertDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function ConcertDetailPage({ params }: ConcertDetailPageProps) {
  const { id } = await params
  const concert = getConcertById(id)

  if (!concert) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-b overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${concert.imageGradient} opacity-20`} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

        <div className="relative h-full flex flex-col items-center justify-center px-4 text-center">
          <h1 className="text-5xl sm:text-6xl font-black text-foreground mb-4">{concert.artist}</h1>
          <p className="text-lg text-zinc-400">{concert.venue}</p>
          <p className="text-lg text-amber-400 font-semibold">{concert.date}</p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h2 className="text-3xl font-black text-foreground mb-2">Pilih Kategori Tiket</h2>
          <p className="text-muted-foreground">Berikan informasi lebih lengkap untuk memproses pesanan Anda</p>
        </div>

        {/* Ticket Tiers Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {concert.tiers.map((tier) => (
            <TicketTierCard
              key={tier.id}
              tier={tier}
              concertId={concert.id}
              concertName={concert.artist}
            />
          ))}
        </div>

        {/* Concert Info Card */}
        <div className="border border-zinc-700/50 rounded-2xl p-8 bg-zinc-900/50">
          <h3 className="text-xl font-bold text-foreground mb-4">Informasi Konser</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Artis</p>
              <p className="text-lg font-semibold text-foreground">{concert.artist}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Tanggal</p>
              <p className="text-lg font-semibold text-foreground">{concert.date}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Lokasi</p>
              <p className="text-lg font-semibold text-foreground">{concert.venue}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Tiket</p>
              <p className="text-lg font-semibold text-foreground">
                {concert.ticketsSold.toLocaleString('id-ID')} / {concert.totalTickets.toLocaleString('id-ID')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
