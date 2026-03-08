"use client"

import { useState } from "react"
import { QrCode, MessageCircle } from "lucide-react"
import Header from "@/components/header"
import RealtimeSection from "@/components/realtime-section"
import EventInfo from "@/components/event-info"
import RobotStatus from "@/components/robot-status"
import AIVoiceGesture from "@/components/ai-voice-gesture"
import RobotExpressions from "@/components/robot-expressions"
import ChatboxSection from "@/components/chatbox-section"
import QRCodeSection from "@/components/qr-code-section"

export default function RobotExhibitionScreen() {
  const [activeTab, setActiveTab] = useState<"home" | "chat" | "qr">("home")
  const [isListening, setIsListening] = useState(false)
  const [isThinking, setIsThinking] = useState(false)
  const [recognizedGesture, setRecognizedGesture] = useState("")
  const [messages, setMessages] = useState([
    { id: 1, type: "bot", text: "Xin chào! Tôi là robot tiếp thị của bạn. Làm cách nào tôi có thể giúp bạn hôm nay?" },
  ])

  const handleChatMessage = (newMessages: typeof messages) => {
    setMessages(newMessages)
    if (newMessages.length > 1 && newMessages[newMessages.length - 1].type === "user") {
      setIsThinking(true)
      setTimeout(() => {
        setIsThinking(false)
      }, 2000)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === "home" && (
              <>
                <RealtimeSection />
                <RobotStatus />
                <EventInfo />
              </>
            )}

            {activeTab === "chat" && <ChatboxSection messages={messages} setMessages={handleChatMessage} />}

            {activeTab === "qr" && <QRCodeSection />}
          </div>

          {/* Side Panel - AI Voice, Expressions & Gesture */}
          <div className="lg:col-span-1 space-y-6">
            <RobotExpressions
              isListening={isListening}
              isThinking={isThinking}
              hasMessage={messages.length > 1}
              recognizedGesture={recognizedGesture}
            />

            <AIVoiceGesture
              isListening={isListening}
              setIsListening={setIsListening}
              recognizedGesture={recognizedGesture}
              setRecognizedGesture={setRecognizedGesture}
            />

            {/* Tab Navigation */}
            <div className="flex gap-2 flex-col">
              <button
                onClick={() => setActiveTab("home")}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  activeTab === "home" ? "bg-cyan-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                Trang chủ
              </button>
              <button
                onClick={() => setActiveTab("chat")}
                className={`px-4 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                  activeTab === "chat" ? "bg-cyan-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                <MessageCircle size={18} /> Chat AI
              </button>
              <button
                onClick={() => setActiveTab("qr")}
                className={`px-4 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                  activeTab === "qr" ? "bg-cyan-500 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                <QrCode size={18} /> QR Code
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
