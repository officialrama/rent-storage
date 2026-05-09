export type Storage = {
  id: string;
  name: string;
  location: string;
  city: string;
  temperature: string;
  capacity: string;
  pricePerDay: number;
  pricePerMonth: number;
  rating: number;
  reviewCount: number;
  available: boolean;
  features: string[];
  description: string;
  image: string;
  coords: { lat: number; lng: number };
  humidity: { base: number; min: number; max: number };
  adminName: string;
};

export type Order = {
  id: string;
  storageId: string;
  storageName: string;
  location: string;
  startDate: string;
  endDate: string;
  duration: number;
  unit: "day" | "month";
  totalPrice: number;
  status: "pending" | "paid" | "active" | "expired";
  virtualAccount: string;
  bank: string;
  createdAt: string;
};

export const storages: Storage[] = [
  {
    id: "cs-001",
    name: "FrostVault Cilincing",
    location: "Jl. Cilincing Raya No. 12, Jakarta Utara",
    city: "Jakarta",
    temperature: "-18°C s/d -25°C",
    capacity: "50 m³",
    pricePerDay: 350000,
    pricePerMonth: 7500000,
    rating: 4.8,
    reviewCount: 124,
    available: true,
    features: ["24 Jam Operasional", "CCTV", "Genset Backup", "Forklift", "Loading Dock"],
    description: "Cold storage premium untuk kebutuhan makanan beku, daging, ikan, dan produk farmasi. Dilengkapi sistem monitoring suhu otomatis dan keamanan 24 jam.",
    image: "warehouse-1",
    coords: { lat: -6.1148, lng: 106.9008 },
    humidity: { base: 82, min: 78, max: 88 },
    adminName: "Pak Hendra",
  },
  {
    id: "cs-002",
    name: "IcePeak Tanjung Priok",
    location: "Jl. Enggano No. 8, Tanjung Priok, Jakarta Utara",
    city: "Jakarta",
    temperature: "-5°C s/d -15°C",
    capacity: "100 m³",
    pricePerDay: 550000,
    pricePerMonth: 12000000,
    rating: 4.6,
    reviewCount: 87,
    available: true,
    features: ["Dekat Pelabuhan", "24 Jam Operasional", "CCTV", "Sertifikasi Halal", "Rak Penyimpanan"],
    description: "Berlokasi strategis dekat Pelabuhan Tanjung Priok. Ideal untuk importir dan eksportir produk perishable. Kapasitas besar dengan akses mudah.",
    image: "warehouse-2",
    coords: { lat: -6.1044, lng: 106.8833 },
    humidity: { base: 85, min: 80, max: 90 },
    adminName: "Bu Santi",
  },
  {
    id: "cs-003",
    name: "CoolBox Cakung",
    location: "Jl. Raya Bekasi KM 18, Cakung, Jakarta Timur",
    city: "Jakarta",
    temperature: "0°C s/d -10°C",
    capacity: "30 m³",
    pricePerDay: 200000,
    pricePerMonth: 4200000,
    rating: 4.5,
    reviewCount: 56,
    available: true,
    features: ["CCTV", "Akses Fleksibel", "Parkir Luas", "Dekat Tol"],
    description: "Cold storage ukuran menengah cocok untuk UKM dan UMKM. Lokasi strategis dekat akses tol Cakung dengan parkir kendaraan besar.",
    image: "warehouse-3",
    coords: { lat: -6.1703, lng: 106.9614 },
    humidity: { base: 75, min: 70, max: 82 },
    adminName: "Pak Doni",
  },
  {
    id: "cs-004",
    name: "ArcticStore Surabaya",
    location: "Jl. Margomulyo No. 45, Surabaya",
    city: "Surabaya",
    temperature: "-20°C s/d -30°C",
    capacity: "200 m³",
    pricePerDay: 900000,
    pricePerMonth: 19000000,
    rating: 4.9,
    reviewCount: 201,
    available: true,
    features: ["ISO 22000", "24 Jam Operasional", "Multi Chamber", "Fumigasi", "CCTV", "Forklift"],
    description: "Cold storage terbesar di Surabaya dengan sertifikasi ISO 22000. Cocok untuk perusahaan distribusi skala besar, eksportir seafood, dan industri makanan.",
    image: "warehouse-4",
    coords: { lat: -7.2492, lng: 112.7340 },
    humidity: { base: 88, min: 84, max: 93 },
    adminName: "Bu Ratna",
  },
  {
    id: "cs-005",
    name: "FreshKeep Bandung",
    location: "Jl. Soekarno-Hatta No. 201, Bandung",
    city: "Bandung",
    temperature: "2°C s/d -8°C",
    capacity: "40 m³",
    pricePerDay: 250000,
    pricePerMonth: 5000000,
    rating: 4.4,
    reviewCount: 43,
    available: false,
    features: ["CCTV", "Monitoring Suhu Digital", "Dekat Pasar"],
    description: "Cold storage untuk produk sayuran, buah-buahan, dan produk segar. Berlokasi strategis dekat pusat distribusi sayuran Bandung.",
    image: "warehouse-5",
    coords: { lat: -6.9147, lng: 107.6098 },
    humidity: { base: 78, min: 73, max: 84 },
    adminName: "Pak Yusuf",
  },
  {
    id: "cs-006",
    name: "GlacierHub Medan",
    location: "Jl. Gatot Subroto No. 78, Medan",
    city: "Medan",
    temperature: "-15°C s/d -25°C",
    capacity: "80 m³",
    pricePerDay: 420000,
    pricePerMonth: 8800000,
    rating: 4.7,
    reviewCount: 95,
    available: true,
    features: ["24 Jam Operasional", "CCTV", "Genset Backup", "Dekat Bandara"],
    description: "Melayani kebutuhan cold storage di kawasan Sumatera Utara. Lokasi strategis dekat Bandara Kualanamu untuk pengiriman udara.",
    image: "warehouse-6",
    coords: { lat: 3.5896, lng: 98.6739 },
    humidity: { base: 80, min: 75, max: 86 },
    adminName: "Pak Rizky",
  },
];

export function getStorageById(id: string): Storage | undefined {
  return storages.find((s) => s.id === id);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}

export const virtualAccounts = {
  BCA: "8277-0123-4567-891",
  BNI: "9889-0876-5432-100",
  Mandiri: "1420-0098-7654-321",
  BRI: "0026-0112-2334-455",
};
