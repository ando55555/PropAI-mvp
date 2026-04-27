import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Sparkles, TrendingUp, Shield, Zap, ChevronRight, MapPin } from 'lucide-react'
import { AI_SUGGESTIONS, PROPERTIES } from '../data/properties'
import PropertyCard from '../components/PropertyCard'

export default function Home() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function handleSearch(q: string) {
    const term = q || query
    if (term.trim()) {
      navigate(`/search?q=${encodeURIComponent(term.trim())}`)
    } else {
      navigate('/search')
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 60%, #4d80ff 0%, transparent 50%), radial-gradient(circle at 75% 30%, #0d34f5 0%, transparent 50%)`,
          }}
        />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20">
            <Sparkles size={14} className="text-yellow-300" />
            AI-powered property search
          </div>

          <h1 className="text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
            Find Your Perfect
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-brand-300">
              Property Match
            </span>
          </h1>

          <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">
            Describe your dream home in plain English. Our AI understands what you need and surfaces
            the best-matched properties instantly.
          </p>

          {/* Search bar */}
          <div className="bg-white rounded-2xl shadow-2xl p-2 flex gap-2 max-w-2xl mx-auto">
            <div className="flex-1 flex items-center gap-3 px-4">
              <Search size={18} className="text-gray-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch('')}
                placeholder="e.g. 3-bed house with garden under $2M in SF..."
                className="flex-1 text-gray-800 placeholder-gray-400 outline-none text-sm"
              />
            </div>
            <button
              onClick={() => handleSearch('')}
              className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm shrink-0"
            >
              Search
            </button>
          </div>

          {/* Suggestion chips */}
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {AI_SUGGESTIONS.slice(0, 4).map((s) => (
              <button
                key={s}
                onClick={() => handleSearch(s)}
                className="text-xs text-white/80 bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 rounded-full transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Active Listings', value: '12,400+' },
            { label: 'AI Matches Made', value: '240K+' },
            { label: 'Avg Days to Close', value: '18 days' },
            { label: 'Client Satisfaction', value: '98.2%' },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-extrabold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-brand-600 font-semibold text-sm mb-1">Featured</p>
            <h2 className="text-3xl font-bold text-gray-900">Latest Listings</h2>
          </div>
          <button
            onClick={() => navigate('/search')}
            className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            View all <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROPERTIES.slice(0, 3).map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>

      {/* Why PropAI */}
      <section className="bg-gray-50 border-t border-gray-100 py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-brand-600 font-semibold text-sm mb-2">Why PropAI</p>
            <h2 className="text-3xl font-bold text-gray-900">A smarter way to find property</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'AI-Powered Matching',
                description:
                  'Natural language search understands your lifestyle preferences, not just square footage.',
                color: 'text-brand-600 bg-brand-50',
              },
              {
                icon: TrendingUp,
                title: 'Market Intelligence',
                description:
                  'Real-time price trends, neighbourhood insights, and investment potential scores.',
                color: 'text-emerald-600 bg-emerald-50',
              },
              {
                icon: Shield,
                title: 'Verified Listings',
                description:
                  'Every listing is verified for accuracy. No ghost listings or outdated data.',
                color: 'text-violet-600 bg-violet-50',
              },
              {
                icon: Zap,
                title: 'Instant Alerts',
                description:
                  'Get notified the moment a property matching your criteria hits the market.',
                color: 'text-yellow-600 bg-yellow-50',
              },
              {
                icon: MapPin,
                title: 'Hyper-Local Search',
                description:
                  'Search by school district, commute time, walkability, or proximity to amenities.',
                color: 'text-rose-600 bg-rose-50',
              },
              {
                icon: Search,
                title: 'Off-Market Deals',
                description:
                  'Access exclusive off-market listings before they hit the public market.',
                color: 'text-cyan-600 bg-cyan-50',
              },
            ].map(({ icon: Icon, title, description, color }) => (
              <div key={title} className="flex gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to find your next home?
          </h2>
          <p className="text-gray-500 mb-8">
            Join thousands of buyers and renters who found their perfect property with PropAI.
          </p>
          <button
            onClick={() => navigate('/chat')}
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-4 rounded-xl text-sm transition-colors shadow-lg shadow-brand-200"
          >
            <Sparkles size={16} />
            Chat with AI Assistant
          </button>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-400">
        © 2024 PropAI. All rights reserved.
      </footer>
    </div>
  )
}
