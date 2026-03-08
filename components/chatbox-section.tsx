"use client"

import { Send, MessageCircle } from "lucide-react"
import { useState } from "react"

interface Message {
  id: number
  type: "user" | "bot"
  text: string
}

interface ChatboxSectionProps {
  messages: Message[]
  setMessages: (messages: Message[]) => void
}

export default function ChatboxSection({ messages, setMessages }: ChatboxSectionProps) {
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (input.trim()) {
      setMessages([
        ...messages,
        { id: messages.length + 1, type: "user", text: input },
        {
          id: messages.length + 2,
          type: "bot",
          text: "Cảm ơn bạn đã hỏi! Tôi đang xử lý câu hỏi của bạn...",
        },
      ])
      setInput("")
    }
  }

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-cyan-500/30 backdrop-blur-sm h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <MessageCircle className="text-cyan-400" size={24} />
        <h2 className="text-xl font-bold">Chat AI</h2>
      </div>

      <div className="flex-1 overflow-y-auto mb-4 space-y-4 bg-slate-900/50 rounded-lg p-4">
        {messages.length === 0 ? (
          <div className="text-center text-slate-400 py-8">
            <MessageCircle size={40} className="mx-auto mb-2 opacity-50" />
            <p>Chưa có tin nhắn nào. Hãy bắt đầu cuộc trò chuyện!</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs rounded-lg px-4 py-2 ${
                  msg.type === "user" ? "bg-cyan-500 text-white" : "bg-slate-700 text-slate-100"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          placeholder="Nhập tin nhắn..."
          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />
        <button
          onClick={handleSend}
          className="bg-cyan-500 hover:bg-cyan-600 px-4 py-3 rounded-lg font-semibold transition-all flex items-center justify-center"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  )
}
