import { Navbar } from '@/components/navbar'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-black text-foreground mb-8">Syarat dan Ketentuan</h1>

        <div className="prose prose-invert max-w-none">
          <p className="text-zinc-400 mb-6">
            Selamat datang di War Ticket. Dengan mengakses dan menggunakan platform kami, Anda menyetujui syarat dan ketentuan berikut.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">1. Penggunaan Platform</h2>
          <p className="text-zinc-400 mb-4">
            Platform War Ticket digunakan untuk pembelian tiket konser secara online. Anda bertanggung jawab atas keakuratan informasi yang diberikan.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">2. Pembelian Tiket</h2>
          <p className="text-zinc-400 mb-4">
            Semua pembelian tiket bersifat final dan tidak dapat dikembalikan, kecuali dalam kondisi tertentu yang ditentukan oleh penyelenggara acara.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">3. Pembatalan dan Pengembalian</h2>
          <p className="text-zinc-400 mb-4">
            Kebijakan pembatalan mengikuti ketentuan penyelenggara acara. War Ticket akan memfasilitasi proses pengembalian sesuai dengan kebijakan tersebut.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">4. Tanggung Jawab</h2>
          <p className="text-zinc-400 mb-4">
            War Ticket bertindak sebagai perantara antara pembeli dan penyelenggara acara. Kami tidak bertanggung jawab atas perubahan jadwal atau pembatalan acara oleh penyelenggara.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">5. Perubahan Syarat</h2>
          <p className="text-zinc-400 mb-4">
            War Ticket berhak mengubah syarat dan ketentuan ini kapan saja. Perubahan akan diberitahukan melalui platform kami.
          </p>

          <div className="mt-12 p-6 bg-zinc-900/50 rounded-xl border border-zinc-800">
            <p className="text-sm text-zinc-500">
              Terakhir diperbarui: April 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}