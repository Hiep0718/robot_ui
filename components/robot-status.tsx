"use client"

import { AlertCircle, Zap, Volume2, Camera, Wifi } from "lucide-react"

export default function RobotStatus() {
  const statusItems = [
    { icon: Zap, label: "Pin", value: "92%", color: "text-green-400" },
    { icon: Volume2, label: "Âm lượng", value: "75%", color: "text-blue-400" },
    { icon: Camera, label: "Camera", value: "OK", color: "text-green-400" },
    { icon: Wifi, label: "Kết nối", value: "Mạnh", color: "text-cyan-400" },
  ]

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-green-500/30 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-4">
        <AlertCircle className="text-green-400" size={24} />
        <h2 className="text-xl font-bold">Trạng thái Robot</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {statusItems.map((item, idx) => {
          const Icon = item.icon
          return (
            <div key={idx} className="bg-slate-900/50 rounded-lg p-4 text-center">
              <Icon className={`${item.color} mx-auto mb-2`} size={24} />
              <p className="text-slate-400 text-xs">{item.label}</p>
              <p className={`font-bold ${item.color}`}>{item.value}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
