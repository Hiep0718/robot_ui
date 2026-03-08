"use client"

import { Zap } from "lucide-react"

export default function Header() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
          <Zap size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Robot Tiếp Thị</h1>
          <p className="text-cyan-400 text-sm">Triển Lãm 2026</p>
        </div>
      </div>

      <div className="hidden md:flex gap-4">
        <div className="text-right">
          <p className="text-slate-400 text-sm">Trạng thái</p>
          <p className="text-green-400 font-semibold">Hoạt động</p>
        </div>
        <div className="w-px bg-slate-700"></div>
        <div className="text-right">
          <p className="text-slate-400 text-sm">Phiên bản</p>
          <p className="text-cyan-400 font-semibold">v1.0</p>
        </div>
      </div>
    </div>
  )
}
