export interface Property {
  id: string
  title: string
  address: string
  city: string
  state: string
  price: number
  beds: number
  baths: number
  sqft: number
  type: 'House' | 'Condo' | 'Apartment' | 'Townhouse'
  status: 'For Sale' | 'For Rent' | 'Sold'
  daysOnMarket: number
  imageUrl: string
  tags: string[]
  description: string
  yearBuilt: number
  lotSize: number
  garage: number
  lat: number
  lng: number
}

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Modern Craftsman with City Views',
    address: '2847 Hillcrest Ave',
    city: 'San Francisco',
    state: 'CA',
    price: 1_850_000,
    beds: 4,
    baths: 3,
    sqft: 2_340,
    type: 'House',
    status: 'For Sale',
    daysOnMarket: 5,
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    tags: ['New Listing', 'City Views', 'Renovated'],
    description:
      'Stunning craftsman-style home featuring panoramic city views, chef\'s kitchen with quartz countertops, and a beautifully landscaped backyard deck perfect for entertaining.',
    yearBuilt: 2018,
    lotSize: 4_200,
    garage: 2,
    lat: 37.7749,
    lng: -122.4194,
  },
  {
    id: '2',
    title: 'Luxury Penthouse in Financial District',
    address: '101 California St #4200',
    city: 'San Francisco',
    state: 'CA',
    price: 3_200_000,
    beds: 3,
    baths: 3.5,
    sqft: 3_100,
    type: 'Condo',
    status: 'For Sale',
    daysOnMarket: 12,
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    tags: ['Penthouse', 'Concierge', 'Bay Views'],
    description:
      'Breathtaking penthouse offering 270-degree views of the Bay, Golden Gate Bridge, and city skyline. Floor-to-ceiling windows, private terrace, and premium finishes throughout.',
    yearBuilt: 2020,
    lotSize: 0,
    garage: 2,
    lat: 37.7931,
    lng: -122.3975,
  },
  {
    id: '3',
    title: 'Charming Victorian in Noe Valley',
    address: '3521 24th Street',
    city: 'San Francisco',
    state: 'CA',
    price: 1_450_000,
    beds: 3,
    baths: 2,
    sqft: 1_850,
    type: 'House',
    status: 'For Sale',
    daysOnMarket: 3,
    imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
    tags: ['Victorian', 'Noe Valley', 'Hot Market'],
    description:
      'Lovingly restored Victorian home on a tree-lined street in coveted Noe Valley. Original period details meet modern updates including a gourmet kitchen and spa bathrooms.',
    yearBuilt: 1905,
    lotSize: 3_000,
    garage: 1,
    lat: 37.7518,
    lng: -122.4328,
  },
  {
    id: '4',
    title: 'Contemporary Condo in SOMA',
    address: '888 Brannan St #612',
    city: 'San Francisco',
    state: 'CA',
    price: 5_800,
    beds: 2,
    baths: 2,
    sqft: 1_200,
    type: 'Condo',
    status: 'For Rent',
    daysOnMarket: 8,
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    tags: ['For Rent', 'Pet Friendly', 'Gym'],
    description:
      'Sleek SOMA condo in a full-amenity building with gym, rooftop deck, and 24/7 concierge. Walking distance to CalTrain, restaurants, and tech campuses.',
    yearBuilt: 2016,
    lotSize: 0,
    garage: 1,
    lat: 37.7719,
    lng: -122.4001,
  },
  {
    id: '5',
    title: 'Spacious Townhouse in Mission Dolores',
    address: '720 Guerrero St',
    city: 'San Francisco',
    state: 'CA',
    price: 2_100_000,
    beds: 4,
    baths: 3.5,
    sqft: 2_800,
    type: 'Townhouse',
    status: 'For Sale',
    daysOnMarket: 21,
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
    tags: ['Townhouse', 'Private Patio', 'EV Charging'],
    description:
      'Elegant new-construction townhouse with four levels of luxurious living. Features a private rooftop terrace, attached 2-car garage with EV charging, and high-end finishes.',
    yearBuilt: 2022,
    lotSize: 1_800,
    garage: 2,
    lat: 37.7617,
    lng: -122.4244,
  },
  {
    id: '6',
    title: 'Bright Studio in Pacific Heights',
    address: '2990 California St #3B',
    city: 'San Francisco',
    state: 'CA',
    price: 3_200,
    beds: 0,
    baths: 1,
    sqft: 650,
    type: 'Apartment',
    status: 'For Rent',
    daysOnMarket: 2,
    imageUrl: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80',
    tags: ['For Rent', 'Studio', 'Pacific Heights'],
    description:
      'Charming studio in the heart of Pacific Heights. High ceilings, hardwood floors, and an updated kitchen. Steps from boutiques, cafes, and Alta Plaza Park.',
    yearBuilt: 1928,
    lotSize: 0,
    garage: 0,
    lat: 37.7882,
    lng: -122.4358,
  },
]

export const AI_SUGGESTIONS = [
  '3-bed homes under $2M in San Francisco',
  'Pet-friendly rentals near downtown',
  'New construction with EV charging',
  'Victorian homes with modern updates',
  'Condos with Bay views',
  'Best school districts in the Bay Area',
]
