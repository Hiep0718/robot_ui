"use client"

import { Mic, Hand } from "lucide-react"

interface AIVoiceGestureProps {
  isListening: boolean
  setIsListening: (value: boolean) => void
  recognizedGesture: string
  setRecognizedGesture: (value: string) => void
}

export default function AIVoiceGesture({
  isListening,
  setIsListening,
  recognizedGesture,
  setRecognizedGesture,
}: AIVoiceGestureProps) {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-orange-500/30 backdrop-blur-sm">
      <h2 className="text-lg font-bold mb-4">Giao tiếp AI bằng Giọng nói</h2>

      {/* Voice Interaction */}
      <div className="mb-6">
        <button
          onClick={() => setIsListening(!isListening)}
          className={`w-full py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-3 text-lg ${
            isListening
              ? "bg-gradient-to-r from-red-500 to-pink-500 animate-pulse"
              : "bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
          }`}
        >
          <Mic size={24} />
          {isListening ? "Đang Lắng nghe..." : "Bắt đầu Nói"}
        </button>

        {isListening && (
          <div className="mt-3 text-center">
            <p className="text-slate-400 text-sm mb-2">Tôi đang nghe...</p>
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-cyan-400 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.1}s`, height: "20px" }}
                ></div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-slate-700 pt-4">
        <p className="text-slate-400 text-sm mb-3">Điều khiển bằng Tay:</p>

        <div className="bg-slate-900/50 rounded-lg p-4 mb-3">
          <div className="flex items-center justify-center mb-3">
            <Hand size={32} className="text-orange-400" />
          </div>

          <div className="space-y-2 text-center">
            <p className="text-slate-400 text-xs">Chuyển động được phát hiện</p>
            <p className="text-orange-400 font-semibold">{recognizedGesture || "Chờ đợi..."}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <button
            onClick={() => setRecognizedGesture("👋 Vẫy tay")}
            className="bg-slate-900/50 p-2 rounded text-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800/70 transition-all"
          >
            Vẫy tay: Xin chào
          </button>
          <button
            onClick={() => setRecognizedGesture("✊ Nắm tay")}
            className="bg-slate-900/50 p-2 rounded text-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800/70 transition-all"
          >
            Nắm tay: Tương tác
          </button>
          <button
            onClick={() => setRecognizedGesture("👆 Từng")}
            className="bg-slate-900/50 p-2 rounded text-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800/70 transition-all"
          >
            Từng: Chuyển tiếp
          </button>
          <button
            onClick={() => setRecognizedGesture("🙌 Hai tay")}
            className="bg-slate-900/50 p-2 rounded text-center text-slate-400 hover:text-cyan-400 hover:bg-slate-800/70 transition-all"
          >
            Hai tay: Đặc biệt
          </button>
        </div>
      </div>
    </div>
  )
}
