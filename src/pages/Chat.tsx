import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, Bot, User, RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { AI_SUGGESTIONS, PROPERTIES } from '../data/properties'

interface Message {
  id: string
  role: 'user' | 'assistant'
  text: string
  properties?: typeof PROPERTIES
}

function generateReply(input: string): { text: string; properties?: typeof PROPERTIES } {
  const q = input.toLowerCase()

  if (q.includes('rent') || q.includes('rental')) {
    const rentals = PROPERTIES.filter((p) => p.status === 'For Rent')
    return {
      text: `I found ${rentals.length} rental properties for you. Here are the top options:`,
      properties: rentals,
    }
  }

  if (q.includes('victorian') || q.includes('historic')) {
    const matches = PROPERTIES.filter((p) =>
      p.tags.some((t) => t.toLowerCase().includes('victorian')) || p.yearBuilt < 1950
    )
    return {
      text: matches.length
        ? `Great taste! I found ${matches.length} charming Victorian or historic homes:`
        : `I don't have any Victorian listings right now, but here are some properties with character:`,
      properties: matches.length ? matches : PROPERTIES.slice(0, 2),
    }
  }

  if (q.includes('penthouse') || q.includes('luxury') || q.includes('view')) {
    const luxe = PROPERTIES.filter(
      (p) => p.price > 2_000_000 || p.tags.some((t) => t.toLowerCase().includes('view') || t.toLowerCase().includes('penthouse'))
    )
    return {
      text: `Here are the luxury properties with stunning views that I'd recommend:`,
      properties: luxe,
    }
  }

  if (q.includes('budget') || q.includes('affordable') || q.includes('cheap')) {
    const budget = [...PROPERTIES].sort((a, b) => a.price - b.price).slice(0, 3)
    return {
      text: `Here are the most affordable options in our current inventory:`,
      properties: budget,
    }
  }

  if (q.includes('school') || q.includes('family') || q.includes('kid')) {
    return {
      text: `Great question! For families, I recommend looking at the Noe Valley and Pacific Heights neighbourhoods in SF — both have highly-rated schools and a strong community feel. Here are some properties in those areas:`,
      properties: PROPERTIES.filter((p) => p.address.includes('Street') || p.city === 'San Francisco').slice(0, 3),
    }
  }

  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return {
      text: `Hi there! I'm your PropAI assistant 👋 I can help you find properties, compare neighbourhoods, understand market trends, or answer any questions about buying or renting. What are you looking for today?`,
    }
  }

  if (q.includes('market') || q.includes('trend') || q.includes('price')) {
    return {
      text: `The San Francisco market remains competitive. Key insights:\n\n• **Median home price**: $1.4M (down 3% YoY)\n• **Average days on market**: 18 days\n• **Price per sqft**: ~$750\n• **Inventory**: Up 12% vs last year — more options for buyers\n\nRent has stabilized, with the median 2-bed at around $3,800/mo. Would you like me to show listings in a specific price range?`,
    }
  }

  // Default: show all
  return {
    text: `I searched our listings for "${input}" and found these properties that might interest you. Shall I narrow it down by price, size, or location?`,
    properties: PROPERTIES.slice(0, 3),
  }
}

export default function Chat() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      text: "Hi! I'm your PropAI assistant. Describe your ideal property in plain English and I'll find the best matches for you. You can ask about price trends, neighbourhoods, or specific features.",
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  function send(text: string) {
    if (!text.trim()) return
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    setTimeout(() => {
      const reply = generateReply(text)
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'assistant', ...reply },
      ])
      setLoading(false)
    }, 900)
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
            <Sparkles size={18} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-gray-900">PropAI Assistant</h1>
            <p className="text-xs text-emerald-500 font-medium">● Online</p>
          </div>
          <button
            onClick={() => setMessages([{
              id: '0',
              role: 'assistant',
              text: "Hi! I'm your PropAI assistant. Describe your ideal property in plain English and I'll find the best matches for you.",
            }])}
            className="ml-auto p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            title="New conversation"
          >
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-5">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'assistant'
                    ? 'bg-gradient-to-br from-brand-500 to-brand-700'
                    : 'bg-gray-200'
                }`}
              >
                {msg.role === 'assistant' ? (
                  <Bot size={16} className="text-white" />
                ) : (
                  <User size={16} className="text-gray-600" />
                )}
              </div>

              <div className={`flex flex-col gap-3 max-w-[80%] ${msg.role === 'user' ? 'items-end' : ''}`}>
                <div
                  className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-brand-600 text-white rounded-tr-sm'
                      : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-sm'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.properties && (
                  <div className="w-full space-y-3">
                    {msg.properties.map((p) => {
                      const isRental = p.status === 'For Rent'
                      return (
                        <button
                          key={p.id}
                          onClick={() => navigate(`/property/${p.id}`)}
                          className="w-full flex gap-3 bg-white border border-gray-100 rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow text-left"
                        >
                          <img
                            src={p.imageUrl}
                            alt={p.title}
                            className="w-20 h-16 rounded-lg object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-gray-900 text-sm line-clamp-1">{p.title}</p>
                            <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                              {p.address}, {p.city}
                            </p>
                            <p className="text-sm font-bold text-brand-700 mt-1">
                              {isRental
                                ? `$${p.price.toLocaleString()}/mo`
                                : `$${(p.price / 1_000_000).toFixed(2)}M`}
                              <span className="text-xs font-normal text-gray-400 ml-2">
                                {p.beds > 0 ? `${p.beds}bd` : 'Studio'} · {p.baths}ba · {p.sqft.toLocaleString()} sqft
                              </span>
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shrink-0">
                <Bot size={16} className="text-white" />
              </div>
              <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>
      </div>

      {/* Suggestions (only on first message) */}
      {messages.length === 1 && (
        <div className="px-4 pb-3">
          <div className="max-w-3xl mx-auto flex flex-wrap gap-2">
            {AI_SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="text-xs font-medium text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-100 px-3 py-1.5 rounded-full transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="bg-white border-t border-gray-100 px-4 py-4">
        <div className="max-w-3xl mx-auto flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send(input)}
            placeholder="Describe your ideal property..."
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-brand-300 focus:bg-white transition-colors"
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || loading}
            className="w-11 h-11 flex items-center justify-center bg-brand-600 hover:bg-brand-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl transition-colors shrink-0"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
