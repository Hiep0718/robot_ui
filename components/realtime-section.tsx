"use client"

import { Clock } from "lucide-react"
import { useState, useEffect } from "react"

export default function RealtimeSection() {
  const [time, setTime] = useState("00:00:00")
  const [date, setDate] = useState("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString("vi-VN"))
      setDate(now.toLocaleDateString("vi-VN", { weekday: "long", year: "numeric", month: "long", day: "numeric" }))
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-cyan-500/30 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-4">
        <Clock className="text-cyan-400" size={24} />
        <h2 className="text-xl font-bold">Thời gian Thực</h2>
      </div>

      <div className="space-y-4">
        <div className="bg-slate-900/50 rounded-xl p-6 text-center">
          <p className="text-6xl font-mono font-bold text-cyan-400">{time}</p>
          <p className="text-slate-400 mt-2 text-lg">{date}</p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-slate-900/50 rounded-lg p-3 text-center">
            <p className="text-slate-400 text-xs">Khách</p>
            <p className="text-2xl font-bold text-green-400">142</p>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-3 text-center">
            <p className="text-slate-400 text-xs">QR Scans</p>
            <p className="text-2xl font-bold text-blue-400">87</p>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-3 text-center">
            <p className="text-slate-400 text-xs">Tương tác</p>
            <p className="text-2xl font-bold text-purple-400">56</p>
          </div>
        </div>
      </div>
    </div>
  )
}
