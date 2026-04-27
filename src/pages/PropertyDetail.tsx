import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Bed,
  Bath,
  Square,
  Calendar,
  Car,
  MapPin,
  Heart,
  Share2,
  Phone,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react'
import { PROPERTIES } from '../data/properties'

export default function PropertyDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const property = PROPERTIES.find((p) => p.id === id)

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <p className="text-6xl mb-4">🏠</p>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Property not found</h2>
          <button onClick={() => navigate('/search')} className="text-brand-600 hover:underline text-sm">
            Back to search
          </button>
        </div>
      </div>
    )
  }

  const isRental = property.status === 'For Rent'
  const price = isRental
    ? `$${property.price.toLocaleString()}/mo`
    : `$${(property.price / 1_000_000).toFixed(2)}M`

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Back */}
      <div className="max-w-5xl mx-auto px-4 pt-6 pb-2">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to results
        </button>
      </div>

      {/* Hero image */}
      <div className="max-w-5xl mx-auto px-4">
        <div className="relative rounded-2xl overflow-hidden h-80 sm:h-[420px]">
          <img
            src={property.imageUrl}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <span
              className={`text-sm font-semibold px-3 py-1.5 rounded-full ${
                isRental ? 'bg-emerald-500 text-white' : 'bg-brand-600 text-white'
              }`}
            >
              {property.status}
            </span>
          </div>
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors">
              <Heart size={18} className="text-gray-600" />
            </button>
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors">
              <Share2 size={18} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Title + price */}
          <div>
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{property.title}</h1>
              <p className="text-2xl font-extrabold text-brand-700 shrink-0">{price}</p>
            </div>
            <div className="flex items-center gap-1.5 text-gray-500 mt-2">
              <MapPin size={15} />
              <span>
                {property.address}, {property.city}, {property.state}
              </span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {property.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-brand-50 text-brand-700 border border-brand-100"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Key stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: Bed, label: 'Bedrooms', value: property.beds || 'Studio' },
              { icon: Bath, label: 'Bathrooms', value: property.baths },
              { icon: Square, label: 'Sq Footage', value: `${property.sqft.toLocaleString()} ft²` },
              { icon: Car, label: 'Garage', value: property.garage === 0 ? 'None' : `${property.garage} car` },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-4 text-center">
                <Icon size={20} className="text-brand-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-900">{value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">About this property</h2>
            <p className="text-gray-600 leading-relaxed">{property.description}</p>
          </div>

          {/* Details */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Property Details</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Property Type', value: property.type },
                { label: 'Year Built', value: property.yearBuilt },
                { label: 'Lot Size', value: property.lotSize > 0 ? `${property.lotSize.toLocaleString()} sqft` : 'N/A' },
                { label: 'Status', value: property.status },
                { label: 'Days on Market', value: property.daysOnMarket },
                { label: 'City', value: `${property.city}, ${property.state}` },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center gap-3 py-3 border-b border-gray-100">
                  <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                  <span className="text-sm text-gray-500 flex-1">{label}</span>
                  <span className="text-sm font-medium text-gray-800">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column — contact card */}
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm sticky top-24">
            <h3 className="font-semibold text-gray-900 mb-1">Interested?</h3>
            <p className="text-sm text-gray-500 mb-5">Contact a PropAI agent today</p>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-white font-bold">
                JD
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">Jamie Davis</p>
                <p className="text-xs text-gray-500">PropAI Certified Agent</p>
                <div className="flex items-center gap-1 mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xs">★</span>
                  ))}
                  <span className="text-xs text-gray-400 ml-1">4.9</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors">
                <Phone size={15} />
                Request a Tour
              </button>
              <button
                onClick={() => navigate('/chat')}
                className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-4 rounded-xl text-sm transition-colors"
              >
                <MessageSquare size={15} />
                Ask AI Assistant
              </button>
            </div>

            <div className="mt-5 pt-5 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar size={14} />
                <span>Listed {property.daysOnMarket} days ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
