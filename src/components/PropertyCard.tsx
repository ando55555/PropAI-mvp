import { Link } from 'react-router-dom'
import { Bed, Bath, Square, MapPin, Clock } from 'lucide-react'
import type { Property } from '../data/properties'

interface Props {
  property: Property
}

export default function PropertyCard({ property }: Props) {
  const isRental = property.status === 'For Rent'

  return (
    <Link
      to={`/property/${property.id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
    >
      <div className="relative overflow-hidden h-52">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              isRental
                ? 'bg-emerald-500 text-white'
                : property.status === 'Sold'
                ? 'bg-gray-500 text-white'
                : 'bg-brand-600 text-white'
            }`}
          >
            {property.status}
          </span>
          {property.tags.slice(0, 1).map((tag) => (
            <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/90 text-gray-700">
              {tag}
            </span>
          ))}
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
          <Clock size={11} />
          {property.daysOnMarket}d on market
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <p className="font-bold text-xl text-gray-900">
            {isRental
              ? `$${property.price.toLocaleString()}/mo`
              : `$${(property.price / 1_000_000).toFixed(2)}M`}
          </p>
          <h3 className="font-semibold text-gray-800 mt-0.5 line-clamp-1">{property.title}</h3>
          <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
            <MapPin size={13} />
            <span className="line-clamp-1">
              {property.address}, {property.city}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600 border-t border-gray-100 pt-3">
          {property.beds > 0 && (
            <div className="flex items-center gap-1.5">
              <Bed size={15} className="text-gray-400" />
              <span>{property.beds} bd</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Bath size={15} className="text-gray-400" />
            <span>{property.baths} ba</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square size={15} className="text-gray-400" />
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
          <span className="ml-auto text-xs font-medium text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
            {property.type}
          </span>
        </div>
      </div>
    </Link>
  )
}
