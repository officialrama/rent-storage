"use client";

import { useEffect, useState } from "react";

type Props = {
  base: number;
  min: number;
  max: number;
  temperature: string;
};

function getStatus(humidity: number): { label: string; color: string; dot: string } {
  if (humidity > 90) return { label: "Peringatan Tinggi", color: "text-red-600", dot: "bg-red-500" };
  if (humidity < 70) return { label: "Peringatan Rendah", color: "text-orange-500", dot: "bg-orange-400" };
  return { label: "Normal", color: "text-green-600", dot: "bg-green-500" };
}

export default function HumiditySensor({ base, min, max, temperature }: Props) {
  const [humidity, setHumidity] = useState(base);
  const [tempVal, setTempVal] = useState(parseFloat(temperature.split("°")[0].replace("s/d -", "").replace("-", "")) * -1 || -18);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const noise = (Math.random() - 0.5) * 2;
      setHumidity((prev) => {
        const next = prev + noise;
        return Math.max(min, Math.min(max, parseFloat(next.toFixed(1))));
      });
      setTempVal((prev) => {
        const drift = (Math.random() - 0.5) * 0.4;
        return parseFloat((prev + drift).toFixed(1));
      });
      setLastUpdated(new Date());
      setTick((t) => t + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, [min, max]);

  const status = getStatus(humidity);
  const gaugePercent = ((humidity - 50) / 50) * 100;
  const circumference = 2 * Math.PI * 44;
  const strokeDashoffset = circumference - (gaugePercent / 100) * circumference;

  return (
    <div className="bg-white rounded-2xl shadow p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-gray-800">Sensor Real-Time</h2>
        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full animate-pulse ${status.dot}`}></span>
          <span className={`text-xs font-semibold ${status.color}`}>{status.label}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Humidity Gauge */}
        <div className="flex flex-col items-center">
          <div className="relative w-28 h-28">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50" cy="50" r="44"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="8"
              />
              <circle
                cx="50" cy="50" r="44"
                fill="none"
                stroke={humidity > 90 ? "#ef4444" : humidity < 70 ? "#f97316" : "#3b82f6"}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{ transition: "stroke-dashoffset 1s ease" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-gray-800">{humidity.toFixed(1)}</span>
              <span className="text-xs text-gray-500">%</span>
            </div>
          </div>
          <p className="text-xs font-semibold text-gray-600 mt-2">💧 Kelembaban</p>
          <p className="text-xs text-gray-400">{min}% – {max}%</p>
        </div>

        {/* Temperature Live */}
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="bg-blue-50 rounded-2xl p-4 w-full text-center">
            <p className="text-3xl font-bold text-blue-700">{tempVal.toFixed(1)}°C</p>
            <p className="text-xs text-gray-500 mt-1">🌡️ Suhu Ruangan</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 w-full text-center">
            <p className="text-sm font-semibold text-gray-700">
              {tick % 2 === 0 ? "●" : "○"}{" "}
              <span className="font-mono text-xs">{lastUpdated.toLocaleTimeString("id-ID")}</span>
            </p>
            <p className="text-xs text-gray-400">Diperbarui tiap 3 detik</p>
          </div>
        </div>
      </div>

      {/* Bar indicators */}
      <div className="mt-4 space-y-2">
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Kelembaban</span>
            <span className="font-medium">{humidity.toFixed(1)}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${humidity}%`,
                backgroundColor: humidity > 90 ? "#ef4444" : humidity < 70 ? "#f97316" : "#3b82f6",
              }}
            />
          </div>
        </div>
        <p className="text-xs text-gray-400 text-right">
          Batas aman: {min}% – {max}%
        </p>
      </div>
    </div>
  );
}
