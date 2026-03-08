"use client"

import { QrCode, ExternalLink } from "lucide-react"

export default function QRCodeSection() {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-purple-500/30 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-6">
        <QrCode className="text-purple-400" size={24} />
        <h2 className="text-xl font-bold">Mã QR - Truy cập Web</h2>
      </div>

      <div className="bg-white rounded-2xl p-6 mb-4 flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full max-w-sm">
          {/* Simplified QR Code placeholder */}
          <rect width="200" height="200" fill="white" />
          <rect x="10" y="10" width="40" height="40" fill="black" />
          <rect x="150" y="10" width="40" height="40" fill="black" />
          <rect x="10" y="150" width="40" height="40" fill="black" />
          {/* Random pattern for QR body */}
          <g fill="black" opacity="0.7">
            {[...Array(100)].map(
              (_, i) =>
                Math.random() > 0.5 && (
                  <rect key={i} x={50 + (i % 10) * 15} y={50 + Math.floor(i / 10) * 15} width="8" height="8" />
                ),
            )}
          </g>
        </svg>
      </div>

      <div className="bg-slate-900/50 rounded-lg p-4 text-center mb-4">
        <p className="text-slate-400 text-sm mb-1">Quét mã này để truy cập</p>
        <p className="text-cyan-400 font-semibold text-lg">exhibition2026.demo.vn</p>
      </div>

      <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2">
        <ExternalLink size={18} />
        Mở liên kết web
      </button>

      <div className="mt-4 p-4 bg-slate-900/50 rounded-lg">
        <p className="text-slate-400 text-sm mb-2">📊 Thống kê QR:</p>
        <div className="grid grid-cols-2 gap-2">
          <div className="text-center">
            <p className="text-slate-500 text-xs">Tổng Scans</p>
            <p className="text-xl font-bold text-purple-400">87</p>
          </div>
          <div className="text-center">
            <p className="text-slate-500 text-xs">Hôm nay</p>
            <p className="text-xl font-bold text-pink-400">24</p>
          </div>
        </div>
      </div>
    </div>
  )
}
