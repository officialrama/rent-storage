"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { formatPrice, virtualAccounts } from "@/app/lib/data";
import Link from "next/link";

type Order = {
  id: string;
  storageName: string;
  location: string;
  startDate: string;
  endDate: string;
  duration: number;
  unit: "day" | "month";
  totalPrice: number;
  status: string;
  bank: string;
  createdAt: string;
};

function PaymentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("orderId") ?? "";
  const [order, setOrder] = useState<Order | null>(null);
  const [copied, setCopied] = useState(false);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60);

  useEffect(() => {
    const orders: Order[] = JSON.parse(localStorage.getItem("coldrent_orders") ?? "[]");
    const found = orders.find((o) => o.id === orderId);
    if (found) setOrder(found);
  }, [orderId]);

  useEffect(() => {
    if (!order || paid) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { clearInterval(timer); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [order, paid]);

  function formatCountdown(secs: number) {
    const h = Math.floor(secs / 3600).toString().padStart(2, "0");
    const m = Math.floor((secs % 3600) / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  }

  function copyVA() {
    const va = virtualAccounts[order?.bank as keyof typeof virtualAccounts] ?? "";
    navigator.clipboard.writeText(va.replace(/-/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleConfirmPayment() {
    setPaying(true);
    setTimeout(() => {
      const orders: Order[] = JSON.parse(localStorage.getItem("coldrent_orders") ?? "[]");
      const updated = orders.map((o) => o.id === orderId ? { ...o, status: "paid" } : o);
      localStorage.setItem("coldrent_orders", JSON.stringify(updated));
      setPaid(true);
      setPaying(false);
    }, 2000);
  }

  if (!order) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">Pesanan tidak ditemukan.</p>
        <Link href="/" className="text-blue-600 font-medium hover:underline">Kembali ke Beranda</Link>
      </div>
    );
  }

  const vaNumber = virtualAccounts[order.bank as keyof typeof virtualAccounts] ?? "—";

  if (paid) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl shadow p-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">✅</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Pembayaran Berhasil!</h1>
          <p className="text-gray-500 text-sm mb-2">Pesanan <strong>{order.id}</strong> telah dikonfirmasi.</p>
          <p className="text-gray-500 text-sm mb-6">Tim kami akan menghubungi Anda dalam 1x24 jam untuk detail akses cold storage.</p>
          <div className="bg-green-50 rounded-xl p-4 text-left mb-6 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Storage</span><span className="font-medium">{order.storageName}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Mulai</span><span className="font-medium">{new Date(order.startDate).toLocaleDateString("id-ID")}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Selesai</span><span className="font-medium">{order.endDate}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Total Bayar</span><span className="font-bold text-green-600">{formatPrice(order.totalPrice)}</span></div>
          </div>
          <Link href="/orders" className="block w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors">
            Lihat Pesanan Saya
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Instruksi Pembayaran</h1>

      {/* Timer */}
      <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 mb-5 flex items-center gap-4">
        <span className="text-3xl">⏱️</span>
        <div>
          <p className="text-xs text-orange-600 font-medium">Selesaikan pembayaran dalam</p>
          <p className="text-2xl font-bold text-orange-600 font-mono">{formatCountdown(timeLeft)}</p>
        </div>
      </div>

      {/* VA Card */}
      <div className="bg-white rounded-2xl shadow p-6 mb-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
            {order.bank}
          </div>
          <div>
            <p className="text-xs text-gray-500">Virtual Account {order.bank}</p>
            <p className="font-bold text-gray-800 text-xl font-mono tracking-wider">{vaNumber}</p>
          </div>
          <button
            onClick={copyVA}
            className={`ml-auto px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
              copied ? "bg-green-100 text-green-700" : "bg-blue-50 text-blue-600 hover:bg-blue-100"
            }`}
          >
            {copied ? "✓ Tersalin" : "Salin"}
          </button>
        </div>

        <div className="border-t pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>No. Pesanan</span><span className="font-medium">{order.id}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Cold Storage</span><span className="font-medium text-right max-w-[60%]">{order.storageName}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Durasi</span>
            <span className="font-medium">{order.duration} {order.unit === "day" ? "hari" : "bulan"}</span>
          </div>
          <div className="flex justify-between font-bold text-gray-900 border-t pt-2">
            <span>Total Transfer</span>
            <span className="text-blue-600 text-base">{formatPrice(order.totalPrice)}</span>
          </div>
        </div>
      </div>

      {/* Cara Bayar */}
      <div className="bg-white rounded-2xl shadow p-5 mb-5">
        <h2 className="font-bold text-gray-800 mb-3">Cara Transfer {order.bank}</h2>
        <ol className="space-y-2 text-sm text-gray-600 list-decimal list-inside">
          <li>Buka aplikasi m-banking atau ATM {order.bank}</li>
          <li>Pilih menu <strong>Transfer</strong> → <strong>Virtual Account</strong></li>
          <li>Masukkan nomor VA: <strong className="font-mono">{vaNumber.replace(/-/g, "")}</strong></li>
          <li>Pastikan nominal transfer sesuai: <strong>{formatPrice(order.totalPrice)}</strong></li>
          <li>Konfirmasi dan selesaikan transaksi</li>
          <li>Simpan bukti pembayaran Anda</li>
        </ol>
      </div>

      {/* Tombol Konfirmasi (simulasi) */}
      <button
        onClick={handleConfirmPayment}
        disabled={paying}
        className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition-colors disabled:opacity-60"
      >
        {paying ? "Memverifikasi..." : "Saya Sudah Transfer (Simulasi)"}
      </button>
      <p className="text-xs text-gray-400 text-center mt-2">
        Pada aplikasi nyata, pembayaran diverifikasi otomatis
      </p>

      <div className="mt-4 text-center">
        <Link href="/orders" className="text-blue-600 text-sm hover:underline">Cek Status Pesanan →</Link>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-gray-400">Memuat pembayaran...</div>}>
      <PaymentContent />
    </Suspense>
  );
}
