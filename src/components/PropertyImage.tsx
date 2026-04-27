import type { Property } from '../data/properties'

const GRADIENTS: Record<string, string> = {
  '1': 'from-blue-400 via-blue-600 to-indigo-700',
  '2': 'from-violet-400 via-purple-600 to-indigo-800',
  '3': 'from-amber-400 via-orange-500 to-rose-600',
  '4': 'from-emerald-400 via-teal-500 to-cyan-700',
  '5': 'from-rose-400 via-pink-500 to-purple-700',
  '6': 'from-sky-400 via-blue-500 to-indigo-600',
}

const TYPE_ICONS: Record<Property['type'], string> = {
  House: '🏠',
  Condo: '🏢',
  Apartment: '🏗️',
  Townhouse: '🏘️',
}

interface Props {
  property: Property
  className?: string
}

export default function PropertyImage({ property, className = '' }: Props) {
  const gradient = GRADIENTS[property.id] ?? 'from-gray-400 via-gray-500 to-gray-700'
  return (
    <div
      className={`bg-gradient-to-br ${gradient} flex flex-col items-center justify-center gap-2 ${className}`}
    >
      <span className="text-4xl">{TYPE_ICONS[property.type]}</span>
      <span className="text-white/80 text-xs font-medium tracking-wide uppercase">
        {property.type}
      </span>
    </div>
  )
}
