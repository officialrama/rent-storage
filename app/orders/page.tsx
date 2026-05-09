"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/app/lib/data";

type Order = {
  id: string;
  storageName: string;
  location: string;
  startDate: string;
  endDate: string;
  duration: number;
  unit: "day" | "month";
  totalPrice: number;
  status: "pending" | "paid" | "active" | "expired";
  bank: string;
  createdAt: string;
};

const statusConfig = {
  pending: { label: "Menunggu Bayar", color: "bg-orange-100 text-orange-700", icon: "⏳" },
  paid: { label: "Lunas", color: "bg-blue-100 text-blue-700", icon: "✅" },
  active: { label: "Aktif", color: "bg-green-100 text-green-700", icon: "✓" },
  expired: { label: "Selesai", color: "bg-gray-100 text-gray-500", icon: "○" },
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("coldrent_orders") ?? "[]");
    setOrders(stored);
    setLoaded(true);
  }, []);

  if (!loaded) {
    return <div className="text-center py-20 text-gray-400">Memuat pesanan...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Pesanan Saya</h1>
        <Link href="/storages" className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors">
          + Pesan Baru
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl shadow p-16 text-center">
          <p className="text-5xl mb-4">📦</p>
          <p className="text-gray-600 font-medium text-lg mb-2">Belum ada pesanan</p>
          <p className="text-gray-400 text-sm mb-6">Mulai sewa cold storage untuk bisnis Anda sekarang</p>
          <Link href="/storages" className="bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
            Cari Cold Storage
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const cfg = statusConfig[order.status] ?? statusConfig.pending;
            return (
              <div key={order.id} className="bg-white rounded-2xl shadow overflow-hidden">
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <p className="font-bold text-gray-900">{order.storageName}</p>
                      <p className="text-xs text-gray-500 mt-0.5">📍 {order.location}</p>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full shrink-0 ${cfg.color}`}>
                      {cfg.icon} {cfg.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div>
                      <p className="text-xs text-gray-400">No. Pesanan</p>
                      <p className="font-medium text-gray-700">{order.id}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Mulai</p>
                      <p className="font-medium text-gray-700">{new Date(order.startDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Durasi</p>
                      <p className="font-medium text-gray-700">{order.duration} {order.unit === "day" ? "hari" : "bulan"}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Total</p>
                      <p className="font-bold text-blue-600">{formatPrice(order.totalPrice)}</p>
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3 bg-gray-50 border-t flex items-center justify-between gap-3">
                  <p className="text-xs text-gray-400">
                    Dipesan: {new Date(order.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                  {order.status === "pending" && (
                    <Link
                      href={`/payment?orderId=${order.id}`}
                      className="bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                    >
                      Bayar Sekarang
                    </Link>
                  )}
                  {order.status === "paid" && (
                    <span className="text-xs text-blue-600 font-medium">Menunggu Konfirmasi Akses</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
