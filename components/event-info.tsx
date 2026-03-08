"use client"

import { Calendar, MapPin, Users } from "lucide-react"

export default function EventInfo() {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-purple-500/30 backdrop-blur-sm">
      <h2 className="text-xl font-bold mb-4">Thông tin Triển Lãm</h2>

      <div className="space-y-3">
        <div className="flex items-start gap-4 bg-slate-900/50 rounded-lg p-4">
          <Calendar className="text-purple-400 mt-1" size={20} />
          <div>
            <p className="text-slate-400 text-sm">Ngày & Giờ</p>
            <p className="font-semibold">15 - 17 Tháng 3, 2026</p>
            <p className="text-slate-400 text-sm">09:00 - 18:00 (mỗi ngày)</p>
          </div>
        </div>

        <div className="flex items-start gap-4 bg-slate-900/50 rounded-lg p-4">
          <MapPin className="text-pink-400 mt-1" size={20} />
          <div>
            <p className="text-slate-400 text-sm">Địa điểm</p>
            <p className="font-semibold">Trung tâm Hội chợ Quốc tế</p>
            <p className="text-slate-400 text-sm">Gian hàng A-7, Tầng 2</p>
          </div>
        </div>

        <div className="flex items-start gap-4 bg-slate-900/50 rounded-lg p-4">
          <Users className="text-cyan-400 mt-1" size={20} />
          <div>
            <p className="text-slate-400 text-sm">Sự kiện chính</p>
            <p className="font-semibold">Đêm Gala Công nghệ AI</p>
            <p className="text-slate-400 text-sm">Ngày 16 tháng 3 - 19:00</p>
          </div>
        </div>
      </div>

      <button className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 py-3 rounded-lg font-semibold transition-all">
        Xem Lịch Sự Kiện Đầy Đủ
      </button>
    </div>
  )
}
