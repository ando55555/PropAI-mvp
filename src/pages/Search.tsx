import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search as SearchIcon, SlidersHorizontal, X, MapPin } from 'lucide-react'
import { PROPERTIES } from '../data/properties'
import PropertyCard from '../components/PropertyCard'

type StatusFilter = 'All' | 'For Sale' | 'For Rent'
type TypeFilter = 'All' | 'House' | 'Condo' | 'Apartment' | 'Townhouse'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [status, setStatus] = useState<StatusFilter>('All')
  const [type, setType] = useState<TypeFilter>('All')
  const [maxPrice, setMaxPrice] = useState<number>(10_000_000)
  const [minBeds, setMinBeds] = useState<number>(0)
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    const q = params.get('q')
    if (q) setQuery(q)
  }, [params])

  const results = useMemo(() => {
    const q = query.toLowerCase()
    return PROPERTIES.filter((p) => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q)

      const matchesStatus = status === 'All' || p.status === status
      const matchesType = type === 'All' || p.type === type
      const matchesPrice = p.price <= maxPrice
      const matchesBeds = p.beds >= minBeds

      return matchesQuery && matchesStatus && matchesType && matchesPrice && matchesBeds
    })
  }, [query, status, type, maxPrice, minBeds])

  function handleSearch() {
    setParams(query ? { q: query } : {})
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Search bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-4 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto flex gap-2">
          <div className="flex-1 flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5">
            <SearchIcon size={16} className="text-gray-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search by location, type, features..."
              className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none"
            />
            {query && (
              <button onClick={() => { setQuery(''); setParams({}) }}>
                <X size={15} className="text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>
          <button
            onClick={handleSearch}
            className="bg-brand-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-700 transition-colors"
          >
            Search
          </button>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
              filtersOpen
                ? 'bg-brand-50 text-brand-700 border-brand-200'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <SlidersHorizontal size={15} />
            Filters
          </button>
        </div>

        {/* Filter panel */}
        {filtersOpen && (
          <div className="max-w-7xl mx-auto mt-3 flex flex-wrap gap-4 items-end">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Status</label>
              <div className="flex gap-1">
                {(['All', 'For Sale', 'For Rent'] as StatusFilter[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatus(s)}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                      status === s
                        ? 'bg-brand-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Type</label>
              <div className="flex gap-1 flex-wrap">
                {(['All', 'House', 'Condo', 'Apartment', 'Townhouse'] as TypeFilter[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                      type === t
                        ? 'bg-brand-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Min Beds: {minBeds === 0 ? 'Any' : `${minBeds}+`}
              </label>
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    onClick={() => setMinBeds(n)}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                      minBeds === n
                        ? 'bg-brand-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {n === 0 ? 'Any' : `${n}+`}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                Max Price: {maxPrice >= 10_000_000 ? 'No limit' : `$${(maxPrice / 1_000_000).toFixed(1)}M`}
              </label>
              <input
                type="range"
                min={500_000}
                max={10_000_000}
                step={100_000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-40 accent-brand-600"
              />
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-2 mb-6 text-sm text-gray-500">
          <MapPin size={14} />
          <span>
            <strong className="text-gray-800">{results.length}</strong> properties found
            {query && (
              <> for <strong className="text-gray-800">"{query}"</strong></>
            )}
          </span>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No properties found</h3>
            <p className="text-gray-500 text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
