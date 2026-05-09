import Link from "next/link";

const steps = [
  {
    icon: "🔍",
    title: "Cari Cold Storage",
    desc: "Gunakan fitur pencarian kami untuk menemukan cold storage berdasarkan kota, kapasitas, rentang suhu, dan fasilitas yang dibutuhkan.",
    detail: ["Filter berdasarkan lokasi", "Lihat spesifikasi detail suhu", "Bandingkan harga antar penyedia", "Cek ulasan dari pengguna lain"],
  },
  {
    icon: "📋",
    title: "Isi Form Pemesanan",
    desc: "Pilih tanggal mulai, durasi sewa (harian atau bulanan), dan lengkapi data diri. Proses hanya butuh 2 menit.",
    detail: ["Pilih durasi sewa fleksibel", "Input jenis barang yang disimpan", "Tanpa kontrak rumit", "Harga sudah transparan di awal"],
  },
  {
    icon: "💳",
    title: "Bayar via Virtual Account",
    desc: "Lakukan pembayaran melalui transfer Virtual Account bank pilihan Anda. Tersedia BCA, BNI, Mandiri, dan BRI.",
    detail: ["Nomor VA unik per transaksi", "Batas waktu 24 jam", "Otomatis terkonfirmasi", "Tersedia via ATM / m-banking / i-banking"],
  },
  {
    icon: "✅",
    title: "Dapatkan Akses Storage",
    desc: "Setelah pembayaran dikonfirmasi, Anda akan mendapat detail akses storage melalui WhatsApp atau email dalam 1x24 jam.",
    detail: ["Notifikasi via WhatsApp", "Dokumen kontrak digital", "Kontak pengelola storage", "Perpanjangan mudah lewat aplikasi"],
  },
];

const faqs = [
  {
    q: "Apakah saya bisa menyewa hanya untuk 1 hari?",
    a: "Ya, tersedia paket sewa harian mulai dari 1 hari. Cocok untuk kebutuhan jangka pendek atau trial sebelum berlangganan bulanan.",
  },
  {
    q: "Apa saja yang bisa disimpan di cold storage?",
    a: "Produk pangan seperti daging, ikan, unggas, sayuran, buah, produk olahan susu, hingga produk farmasi dan bahan kimia yang memerlukan penyimpanan dingin.",
  },
  {
    q: "Bagaimana jika pembayaran sudah dilakukan tapi pesanan tidak terkonfirmasi?",
    a: "Hubungi tim support kami di 0800-1234-5678 (gratis) atau chat langsung. Kami akan membantu konfirmasi dalam 2 jam kerja.",
  },
  {
    q: "Apakah bisa refund jika membatalkan pesanan?",
    a: "Pembatalan lebih dari 48 jam sebelum tanggal mulai mendapat refund 100%. Pembatalan kurang dari 48 jam dikenakan biaya 50% dari total.",
  },
  {
    q: "Apakah tersedia monitoring suhu real-time?",
    a: "Beberapa cold storage mitra kami dilengkapi sensor suhu IoT. Fitur ini tertera pada detail setiap listing dengan label 'Monitoring Suhu Digital'.",
  },
];

export default function HowItWorksPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-linear-to-br from-blue-700 to-blue-500 text-white py-12 px-4 text-center">
        <h1 className="text-3xl font-bold mb-3">Cara Kerja ColdRent</h1>
        <p className="text-blue-100 max-w-xl mx-auto text-sm leading-relaxed">
          Sewa cold storage untuk bisnis Anda semudah memesan tiket perjalanan. Proses cepat, transparan, dan terpercaya.
        </p>
      </section>

      {/* Steps */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-5 bg-white rounded-2xl shadow p-6">
              <div className="shrink-0">
                <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl shadow">
                  {step.icon}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">LANGKAH {i + 1}</span>
                </div>
                <h2 className="text-lg font-bold text-gray-800 mb-1">{step.title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">{step.desc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {step.detail.map((d) => (
                    <li key={d} className="flex items-center gap-1.5 text-xs text-gray-600">
                      <span className="text-green-500 font-bold">✓</span> {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-100 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">Pertanyaan Umum (FAQ)</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl shadow p-5">
                <p className="font-semibold text-gray-800 text-sm mb-2">❓ {faq.q}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-3">Siap Mulai Menyewa?</h2>
        <p className="text-gray-500 text-sm mb-6">Temukan cold storage terbaik untuk kebutuhan bisnis Anda sekarang.</p>
        <Link href="/storages" className="bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors">
          Cari Cold Storage
        </Link>
      </section>
    </div>
  );
}
