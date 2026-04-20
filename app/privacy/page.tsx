import { Navbar } from '@/components/navbar'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-black text-foreground mb-8">Kebijakan Privasi</h1>

        <div className="prose prose-invert max-w-none">
          <p className="text-zinc-400 mb-6">
            War Ticket berkomitmen untuk melindungi privasi dan data pribadi Anda. Kebijakan privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">1. Informasi yang Kami Kumpulkan</h2>
          <p className="text-zinc-400 mb-4">
            Kami mengumpulkan informasi yang Anda berikan saat mendaftar, membeli tiket, atau berinteraksi dengan platform kami, termasuk nama, email, nomor telepon, dan informasi pembayaran.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">2. Penggunaan Informasi</h2>
          <p className="text-zinc-400 mb-4">
            Informasi Anda digunakan untuk memproses pembelian tiket, mengirim konfirmasi, memberikan dukungan pelanggan, dan meningkatkan layanan kami.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">3. Perlindungan Data</h2>
          <p className="text-zinc-400 mb-4">
            Kami menggunakan teknologi keamanan terkini untuk melindungi data Anda dari akses tidak sah, perubahan, pengungkapan, atau penghancuran.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">4. Berbagi Informasi</h2>
          <p className="text-zinc-400 mb-4">
            Kami tidak menjual atau menyewakan informasi pribadi Anda kepada pihak ketiga. Informasi hanya dibagikan kepada penyelenggara acara untuk keperluan acara.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">5. Hak Anda</h2>
          <p className="text-zinc-400 mb-4">
            Anda berhak mengakses, memperbarui, atau menghapus informasi pribadi Anda. Hubungi kami jika Anda ingin menggunakan hak-hak ini.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">6. Cookies</h2>
          <p className="text-zinc-400 mb-4">
            Kami menggunakan cookies untuk meningkatkan pengalaman Anda di platform kami. Anda dapat mengelola preferensi cookies melalui pengaturan browser.
          </p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">7. Perubahan Kebijakan</h2>
          <p className="text-zinc-400 mb-4">
            Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu. Perubahan akan diberitahukan melalui platform kami.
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