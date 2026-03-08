"use client"

import { useEffect, useState } from "react"

interface RobotExpressionsProps {
  isListening: boolean
  isThinking: boolean
  hasMessage: boolean
  recognizedGesture: string
}

type Expression = "happy" | "listening" | "thinking" | "surprised" | "interactive"

export default function RobotExpressions({
  isListening,
  isThinking,
  hasMessage,
  recognizedGesture,
}: RobotExpressionsProps) {
  const [expression, setExpression] = useState<Expression>("happy")

  useEffect(() => {
    if (isThinking) {
      setExpression("thinking")
    } else if (isListening) {
      setExpression("listening")
    } else if (recognizedGesture) {
      setExpression("interactive")
    } else if (hasMessage) {
      setExpression("surprised")
    } else {
      setExpression("happy")
    }
  }, [isListening, isThinking, hasMessage, recognizedGesture])

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-purple-500/30 backdrop-blur-sm">
      <h3 className="text-lg font-bold mb-6 text-center">Robot Biểu cảm</h3>

      {/* Robot Face Container */}
      <div className="flex justify-center mb-6">
        <div className="relative w-40 h-40 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center shadow-2xl">
          {/* Eyes */}
          <div className="absolute flex gap-8">
            {expression === "happy" && (
              <>
                <div className="w-6 h-6 bg-gray-800 rounded-full animate-pulse"></div>
                <div className="w-6 h-6 bg-gray-800 rounded-full animate-pulse"></div>
              </>
            )}

            {expression === "listening" && (
              <>
                <div className="w-6 h-8 bg-gray-800 rounded-full flex items-center justify-center animate-bounce"></div>
                <div className="w-6 h-8 bg-gray-800 rounded-full flex items-center justify-center animate-bounce"></div>
              </>
            )}

            {expression === "thinking" && (
              <>
                <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-gray-400 rounded-full animate-spin"></div>
                </div>
                <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-gray-400 rounded-full animate-spin"></div>
                </div>
              </>
            )}

            {expression === "surprised" && (
              <>
                <div className="w-8 h-8 bg-gray-800 rounded-full animate-pulse"></div>
                <div className="w-8 h-8 bg-gray-800 rounded-full animate-pulse"></div>
              </>
            )}

            {expression === "interactive" && (
              <>
                <div className="w-6 h-6 bg-cyan-500 rounded-full animate-pulse shadow-lg shadow-cyan-500"></div>
                <div className="w-6 h-6 bg-cyan-500 rounded-full animate-pulse shadow-lg shadow-cyan-500"></div>
              </>
            )}
          </div>

          {/* Mouth */}
          <div className="absolute top-24">
            {expression === "happy" && (
              <svg width="40" height="20" viewBox="0 0 40 20" className="animate-pulse">
                <path d="M 10 10 Q 20 18 30 10" stroke="#4B5563" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            )}

            {expression === "listening" && (
              <svg width="40" height="20" viewBox="0 0 40 20" className="animate-bounce">
                <circle cx="20" cy="10" r="6" fill="#4B5563" />
              </svg>
            )}

            {expression === "thinking" && (
              <svg width="40" height="20" viewBox="0 0 40 20" className="animate-pulse">
                <path d="M 10 15 Q 20 8 30 15" stroke="#4B5563" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            )}

            {expression === "surprised" && (
              <svg width="40" height="25" viewBox="0 0 40 25" className="animate-pulse">
                <circle cx="20" cy="12" r="8" fill="#4B5563" />
              </svg>
            )}

            {expression === "interactive" && (
              <svg width="40" height="20" viewBox="0 0 40 20" className="animate-bounce">
                <path d="M 10 10 Q 20 16 30 10" stroke="#06B6D4" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            )}
          </div>
        </div>
      </div>

      {/* Expression Status */}
      <div className="text-center space-y-2">
        <p className="text-sm text-slate-400">Trạng thái hiện tại</p>
        <p className="text-lg font-semibold text-cyan-400">
          {expression === "happy" && "😊 Vui vẻ & Sẵn sàng"}
          {expression === "listening" && "👂 Đang Lắng nghe"}
          {expression === "thinking" && "🤔 Đang Suy nghĩ"}
          {expression === "surprised" && "😲 Bất ngờ"}
          {expression === "interactive" && "✋ Đang Tương tác"}
        </p>
      </div>

      {/* Expression Indicators */}
      <div className="mt-6 grid grid-cols-2 gap-2">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <div className={`w-2 h-2 rounded-full ${isListening ? "bg-orange-400 animate-pulse" : "bg-slate-600"}`}></div>
          Lắng nghe
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <div className={`w-2 h-2 rounded-full ${isThinking ? "bg-purple-400 animate-pulse" : "bg-slate-600"}`}></div>
          Suy nghĩ
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <div className={`w-2 h-2 rounded-full ${hasMessage ? "bg-pink-400 animate-pulse" : "bg-slate-600"}`}></div>
          Tin nhắn
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <div
            className={`w-2 h-2 rounded-full ${recognizedGesture ? "bg-cyan-400 animate-pulse" : "bg-slate-600"}`}
          ></div>
          Cử chỉ
        </div>
      </div>
    </div>
  )
}
