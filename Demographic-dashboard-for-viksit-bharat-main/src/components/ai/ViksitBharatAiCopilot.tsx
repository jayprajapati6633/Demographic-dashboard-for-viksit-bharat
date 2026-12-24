"use client"

import React, { useState, useRef, useEffect } from "react"
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  RotateCcw,
  Minimize2,
  Maximize2,
  Copy,
  Check,
  Lightbulb,
  ArrowUpRight,
  TrendingUp,
  Cpu,
} from "lucide-react"

export interface ChatMessage {
  id: string
  sender: "user" | "ai"
  text: string
  timestamp: string
}

const STARTER_PROMPTS = [
  {
    icon: "🎓",
    title: "Literacy Leaders",
    query: "Which districts lead in literacy rate in Gujarat, and which need priority intervention?",
  },
  {
    icon: "👥",
    title: "2047 Population Forecast",
    query: "What is Gujarat's projected population in 2047 and the demographic dividend window?",
  },
  {
    icon: "⚖️",
    title: "Ahmedabad vs Surat",
    query: "Compare Ahmedabad and Surat demographics, workforce, and strategic economic roles towards 2047.",
  },
  {
    icon: "🏥",
    title: "Healthcare Access Priorities",
    query: "What are the healthcare access priorities and hospital requirements for Dang and Dahod?",
  },
  {
    icon: "💼",
    title: "Employment & Manufacturing",
    query: "What is Gujarat's employment rate and sectoral distribution across services and manufacturing?",
  },
]

export function ViksitBharatAiCopilot() {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [isMinimized, setIsMinimized] = useState<boolean>(false)
  const [inputMessage, setInputMessage] = useState<string>("")
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "ai",
      text: `### Namaste! I am Viksit AI 🇮🇳
Your specialized demographic intelligence analyst and policy copilot for **Viksit Bharat 2047 - Gujarat**.

Ask me anything about Gujarat's 33 districts, demographic growth trajectories, healthcare access, literacy targets, or urban planning scenarios.`,
      timestamp: "Just now",
    },
  ])

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom()
      inputRef.current?.focus()
    }
  }, [messages, isOpen, isMinimized])

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim()
    if (!query || isLoading) return

    const userMsgId = `user-${Date.now()}`
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })

    const newMessages: ChatMessage[] = [
      ...messages,
      {
        id: userMsgId,
        sender: "user",
        text: query,
        timestamp: timeStr,
      },
    ]

    setMessages(newMessages)
    setInputMessage("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/ai/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          history: newMessages.slice(-6),
        }),
      })

      const data = await response.json()
      const aiReply =
        data?.reply ||
        "I am currently analyzing demographic indicators. Please verify your query or explore the interactive charts on the dashboard."

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: aiReply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: "ai",
          text: "⚠️ An error occurred while communicating with the demographic intelligence engine. Please try again.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleClearChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: "ai",
        text: `### Chat Cleared.
Ask me any question about Gujarat's demographic indicators or policy targets for Viksit Bharat 2047!`,
        timestamp: "Just now",
      },
    ])
  }

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <>
      {/* 1. SIMPLE & COMPACT FLOATING TRIGGER BUTTON */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => {
            setIsOpen(true)
            setIsMinimized(false)
          }}
          className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2 rounded-full bg-[#101b4d] hover:bg-blue-900 text-white px-3.5 py-2 shadow-md hover:shadow-lg border border-blue-400/30 transition-all duration-200 active:scale-95 cursor-pointer text-xs font-bold select-none"
        >
          <Sparkles className="h-3.5 w-3.5 text-sky-400" />
          <span>Viksit AI</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </button>
      )}

      {/* 2. CHAT DRAWER / WINDOW */}
      {isOpen && (
        <div
          className={`fixed right-3 bottom-3 sm:right-6 sm:bottom-6 z-50 flex flex-col rounded-3xl border border-blue-200/90 bg-white shadow-[0_24px_70px_rgba(16,27,77,0.25)] backdrop-blur-2xl transition-all duration-300 overflow-hidden ${
            isMinimized
              ? "w-[300px] sm:w-[340px] h-[64px]"
              : "w-[94vw] sm:w-[450px] md:w-[480px] h-[600px] max-h-[86vh]"
          }`}
        >
          {/* Subtle Indian Tricolor Accent Line on Top */}
          <div className="h-[2.5px] w-full bg-gradient-to-r from-amber-500 via-white to-emerald-500" />

          {/* Header Bar */}
          <div className="flex h-15 shrink-0 items-center justify-between border-b border-slate-100 bg-gradient-to-r from-[#0b132b] via-[#101b4d] to-[#162254] px-4 text-white">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 text-white shadow-xs">
                <Cpu className="h-4 w-4" />
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[#101b4d]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs sm:text-[13px] font-black tracking-tight leading-tight">
                    Viksit AI Copilot
                  </h3>
                  <span className="text-[9px] font-bold text-emerald-300 bg-emerald-950/70 px-1.5 py-0.2 rounded-full border border-emerald-500/30">
                    Online
                  </span>
                </div>
                <p className="text-[9.5px] text-blue-200/70 font-medium">
                  Gujarat 2047 Policy Intelligence
                </p>
              </div>
            </div>

            {/* Window Controls */}
            <div className="flex items-center gap-1">
              {!isMinimized && (
                <button
                  type="button"
                  onClick={handleClearChat}
                  title="Clear Chat"
                  className="h-7 w-7 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white flex items-center justify-center transition"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsMinimized((prev) => !prev)}
                title={isMinimized ? "Expand" : "Minimize"}
                className="h-7 w-7 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white flex items-center justify-center transition"
              >
                {isMinimized ? <Maximize2 className="h-3.5 w-3.5" /> : <Minimize2 className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close"
                className="h-7 w-7 rounded-lg text-slate-300 hover:bg-rose-500/20 hover:text-rose-300 flex items-center justify-center transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Body Content (only visible when not minimized) */}
          {!isMinimized && (
            <>
              {/* Message Feed Container */}
              <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3.5 text-xs text-slate-700 bg-slate-50/60">
                {messages.map((msg) => {
                  const isUser = msg.sender === "user"
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}
                    >
                      {!isUser && (
                        <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs border border-blue-200/60">
                          <Bot className="h-3.5 w-3.5" />
                        </div>
                      )}

                      <div
                        className={`max-w-[86%] rounded-2xl p-3 shadow-2xs leading-relaxed transition-all ${
                          isUser
                            ? "bg-[#101b4d] text-white rounded-br-xs font-medium"
                            : "bg-white text-slate-800 border border-slate-200/90 rounded-bl-xs"
                        }`}
                      >
                        {/* Message Header for AI with Copy button */}
                        {!isUser && (
                          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-1.5 text-[10px] text-slate-400">
                            <span className="font-semibold text-blue-900 flex items-center gap-1">
                              <Sparkles className="h-2.5 w-2.5 text-blue-500" />
                              Viksit Policy Insight
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyText(msg.id, msg.text)}
                              className="flex items-center gap-1 text-[9.5px] hover:text-blue-600 transition"
                            >
                              {copiedId === msg.id ? (
                                <>
                                  <Check className="h-2.5 w-2.5 text-emerald-600" />
                                  <span className="text-emerald-600 font-bold">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-2.5 w-2.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}

                        {/* Render Markdown-like content cleanly */}
                        <div className="space-y-1.5 whitespace-pre-wrap">
                          {formatMarkdownReply(msg.text)}
                        </div>

                        <div
                          className={`mt-1.5 text-[9px] ${
                            isUser ? "text-blue-200/70 text-right" : "text-slate-400 text-right"
                          }`}
                        >
                          {msg.timestamp}
                        </div>
                      </div>

                      {isUser && (
                        <div className="h-7 w-7 rounded-xl bg-[#101b4d] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                          <User className="h-3.5 w-3.5" />
                        </div>
                      )}
                    </div>
                  )
                })}

                {/* Loading Typing Indicator */}
                {isLoading && (
                  <div className="flex gap-2.5 items-center">
                    <div className="h-7 w-7 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 shadow-2xs border border-blue-200/60">
                      <Bot className="h-3.5 w-3.5" />
                    </div>
                    <div className="rounded-2xl border border-blue-200/80 bg-white px-3.5 py-2.5 shadow-2xs flex items-center gap-2 text-slate-500 text-xs">
                      <span className="font-semibold text-blue-900 text-[11px]">
                        Analyzing Gujarat demographic indicators
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Starter Suggestions Strip */}
              {messages.length <= 3 && (
                <div className="px-3.5 pt-2.5 pb-1 bg-white border-t border-slate-100">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    <Lightbulb className="h-3 w-3 text-amber-500" />
                    <span>Quick Strategic Inquiries</span>
                  </div>
                  <div className="flex gap-1.5 overflow-x-auto pb-1.5 no-scrollbar">
                    {STARTER_PROMPTS.map((p) => (
                      <button
                        key={p.title}
                        type="button"
                        onClick={() => handleSendMessage(p.query)}
                        className="group shrink-0 flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-slate-50/80 px-2.5 py-1.5 text-[10.5px] font-semibold text-slate-700 hover:bg-blue-50/80 hover:border-blue-300 hover:text-blue-800 transition active:scale-98 shadow-2xs"
                      >
                        <span>{p.icon}</span>
                        <span>{p.title}</span>
                        <ArrowUpRight className="h-2.5 w-2.5 text-slate-400 group-hover:text-blue-600 transition" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Bar */}
              <div className="p-3 bg-white border-t border-slate-200/80">
                <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-1 pl-3 focus-within:border-blue-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20 transition-all shadow-2xs">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isLoading}
                    placeholder="Ask about literacy, employment, 2047 goals..."
                    className="flex-1 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 outline-none font-medium"
                  />

                  <button
                    type="button"
                    onClick={() => handleSendMessage()}
                    disabled={!inputMessage.trim() || isLoading}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-xs hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:pointer-events-none transition"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between text-[9px] text-slate-400 mt-1.5 px-1 font-medium">
                  <span>Press <kbd className="px-1 py-0.2 rounded bg-slate-100 border border-slate-200 text-slate-600">Enter ↵</kbd> to query</span>
                  <span className="font-semibold text-blue-600 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    InsForge AI Active
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}

// Lightweight Markdown formatter for chat message rendering
function formatMarkdownReply(text: string) {
  const lines = text.split("\n")
  return lines.map((line, idx) => {
    // Header 3
    if (line.startsWith("### ")) {
      return (
        <h4 key={idx} className="text-xs sm:text-[13px] font-black text-[#101b4d] mt-2 mb-1 flex items-center gap-1.5">
          {line.replace("### ", "")}
        </h4>
      )
    }
    // Header 4
    if (line.startsWith("#### ")) {
      return (
        <h5 key={idx} className="text-[11.5px] font-bold text-blue-900 mt-1.5 mb-0.5">
          {line.replace("#### ", "")}
        </h5>
      )
    }
    // Bullet list
    if (line.startsWith("- ") || line.startsWith("* ")) {
      const content = line.substring(2)
      return (
        <div key={idx} className="flex items-start gap-1.5 ml-1 my-0.5">
          <span className="text-blue-500 font-black leading-tight text-xs">•</span>
          <span className="flex-1 leading-relaxed">{renderInlineBold(content)}</span>
        </div>
      )
    }
    // Numbered list
    if (/^\d+\.\s/.test(line)) {
      const num = line.match(/^\d+/)?.[0]
      const content = line.replace(/^\d+\.\s/, "")
      return (
        <div key={idx} className="flex items-start gap-1.5 ml-1 my-0.5">
          <span className="font-bold text-blue-600">{num}.</span>
          <span className="flex-1 leading-relaxed">{renderInlineBold(content)}</span>
        </div>
      )
    }
    // Table row indicator
    if (line.startsWith("|")) {
      return (
        <div key={idx} className="font-mono text-[10px] text-slate-600 overflow-x-auto py-0.5 bg-slate-50 px-1 rounded">
          {line}
        </div>
      )
    }
    // Standard paragraph line
    if (!line.trim()) {
      return <div key={idx} className="h-1" />
    }
    return <p key={idx} className="leading-relaxed">{renderInlineBold(line)}</p>
  })
}

// Simple bold parser
function renderInlineBold(str: string) {
  const parts = str.split(/(\*\*.*?\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-extrabold text-[#101b4d]">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return part
  })
}
