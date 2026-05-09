"use client";

import { useState } from "react";

type Props = {
  lat: number;
  lng: number;
  name: string;
  address: string;
};

export default function StorageMap({ lat, lng, name, address }: Props) {
  const [loaded, setLoaded] = useState(false);

  const embedUrl =
    `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed&hl=id`;

  const googleMapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;

  return (
    <div className="bg-white rounded-2xl shadow p-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold text-gray-800">Lokasi Storage</h2>
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-blue-600 font-medium hover:underline flex items-center gap-1"
        >
          Buka di Maps ↗
        </a>
      </div>

      <div className="relative rounded-xl overflow-hidden bg-gray-100" style={{ height: 240 }}>
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 z-10 bg-gray-100">
            <span className="text-3xl animate-bounce">📍</span>
            <p className="text-xs text-gray-500">Memuat peta...</p>
          </div>
        )}
        <iframe
          src={embedUrl}
          width="100%"
          height="240"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoaded(true)}
          title={`Lokasi ${name}`}
        />
      </div>

      <div className="mt-3 flex items-start gap-2">
        <span className="text-red-500 text-base mt-0.5 shrink-0">📍</span>
        <div>
          <p className="text-sm font-semibold text-gray-800">{name}</p>
          <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{address}</p>
          <p className="text-xs text-gray-400 mt-1 font-mono">
            {lat.toFixed(4)}, {lng.toFixed(4)}
          </p>
        </div>
      </div>
    </div>
  );
}
