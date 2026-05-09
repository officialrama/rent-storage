"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getStorageById, formatPrice } from "@/app/lib/data";
import Link from "next/link";
import { Suspense } from "react";

function BookingForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id") ?? "";
  const storage = getStorageById(id);

  const today = new Date().toISOString().split("T")[0];
  const [unit, setUnit] = useState<"day" | "month">("day");
  const [startDate, setStartDate] = useState(today);
  const [duration, setDuration] = useState(7);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [goods, setGoods] = useState("");
  const [bank, setBank] = useState("BCA");
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!storage) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">Storage tidak ditemukan.</p>
        <Link href="/storages" className="text-blue-600 font-medium hover:underline">Kembali ke daftar</Link>
      </div>
    );
  }

  const pricePerUnit = unit === "day" ? storage.pricePerDay : storage.pricePerMonth;
  const total = pricePerUnit * duration;
  const adminFee = 5000;
  const grandTotal = total + adminFee;

  const endDate = (() => {
    const d = new Date(startDate);
    if (unit === "day") d.setDate(d.getDate() + duration);
    else d.setMonth(d.getMonth() + duration);
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  })();

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Nama wajib diisi";
    if (!phone.trim()) e.phone = "Nomor HP wajib diisi";
    if (!goods.trim()) e.goods = "Jenis barang wajib diisi";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!storage) return;
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    const order = {
      id: "ORD-" + Date.now(),
      storageId: storage.id,
      storageName: storage.name,
      location: storage.location,
      startDate,
      endDate,
      duration,
      unit,
      totalPrice: grandTotal,
      status: "pending",
      bank,
      createdAt: new Date().toISOString(),
    };
    const existing = JSON.parse(localStorage.getItem("coldrent_orders") ?? "[]");
    existing.unshift(order);
    localStorage.setItem("coldrent_orders", JSON.stringify(existing));
    router.push(`/payment?orderId=${order.id}`);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <nav className="text-xs text-gray-500 mb-5">
        <Link href="/" className="hover:text-blue-600">Beranda</Link>
        <span className="mx-1">/</span>
        <Link href="/storages" className="hover:text-blue-600">Cold Storage</Link>
        <span className="mx-1">/</span>
        <Link href={`/storages/${storage.id}`} className="hover:text-blue-600">{storage.name}</Link>
        <span className="mx-1">/</span>
        <span className="text-gray-800">Pemesanan</span>
      </nav>

      <h1 className="text-2xl font-bold text-gray-800 mb-6">Form Pemesanan</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Form Fields */}
        <div className="md:col-span-2 space-y-5">
          {/* Storage Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex gap-4 items-center">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center text-3xl shrink-0">🏭</div>
            <div>
              <p className="font-bold text-gray-800">{storage.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">📍 {storage.location}</p>
              <p className="text-xs text-blue-600 mt-1 font-medium">❄️ {storage.temperature} · 📦 {storage.capacity}</p>
            </div>
          </div>

          {/* Durasi Sewa */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="font-bold text-gray-800 mb-4">Detail Sewa</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Satuan Sewa</label>
                <div className="flex gap-3">
                  {(["day", "month"] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-colors ${
                        unit === u ? "border-blue-600 bg-blue-600 text-white" : "border-gray-200 text-gray-600 hover:border-blue-300"
                      }`}
                    >
                      {u === "day" ? "Per Hari" : "Per Bulan"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Tanggal Mulai</label>
                  <input
                    type="date"
                    value={startDate}
                    min={today}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">
                    Durasi ({unit === "day" ? "Hari" : "Bulan"})
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={unit === "day" ? 30 : 12}
                    value={duration}
                    onChange={(e) => setDuration(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Data Penyewa */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="font-bold text-gray-800 mb-4">Data Penyewa</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Nama Lengkap *</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  className={`w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.name ? "border-red-400" : "border-gray-200"}`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Nomor HP / WhatsApp *</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className={`w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.phone ? "border-red-400" : "border-gray-200"}`}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Nama Perusahaan (opsional)</label>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="CV / PT / Perorangan"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Jenis Barang yang Disimpan *</label>
                <input
                  value={goods}
                  onChange={(e) => setGoods(e.target.value)}
                  placeholder="cth: daging sapi beku, ikan, sayuran segar"
                  className={`w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${errors.goods ? "border-red-400" : "border-gray-200"}`}
                />
                {errors.goods && <p className="text-red-500 text-xs mt-1">{errors.goods}</p>}
              </div>
            </div>
          </div>

          {/* Pilih Bank */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="font-bold text-gray-800 mb-4">Metode Pembayaran</h2>
            <p className="text-xs text-gray-500 mb-3">Pilih bank untuk Virtual Account</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {["BCA", "BNI", "Mandiri", "BRI"].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBank(b)}
                  className={`py-3 rounded-xl border-2 text-sm font-bold transition-colors ${
                    bank === b ? "border-blue-600 bg-blue-50 text-blue-700" : "border-gray-200 text-gray-600 hover:border-blue-300"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-3">Pembayaran via transfer Virtual Account. Batas waktu 24 jam.</p>
          </div>
        </div>

        {/* Summary */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-2xl shadow p-5 sticky top-20">
            <h2 className="font-bold text-gray-800 mb-4">Ringkasan Pesanan</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Mulai</span>
                <span className="font-medium">{new Date(startDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Selesai</span>
                <span className="font-medium">{endDate}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Durasi</span>
                <span className="font-medium">{duration} {unit === "day" ? "hari" : "bulan"}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Harga/unit</span>
                <span className="font-medium">{formatPrice(pricePerUnit)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Biaya Admin</span>
                <span className="font-medium">{formatPrice(adminFee)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-gray-900">
                <span>Total</span>
                <span className="text-blue-600">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors"
            >
              Lanjut ke Pembayaran →
            </button>
            <p className="text-xs text-gray-400 text-center mt-2">Pesanan belum diproses sebelum pembayaran</p>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-gray-400">Memuat...</div>}>
      <BookingForm />
    </Suspense>
  );
}
