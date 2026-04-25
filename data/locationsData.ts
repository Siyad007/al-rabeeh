export interface Location {
  id: number
  name: string
  arabicName: string
  address: string
  city: string
  phone: string
  whatsapp: string
  hours: {
    weekday: string
    weekend: string
    friday: string
  }
  image: string
  mapUrl: string
  features: string[]
  isNew: boolean
  isFeatured: boolean
  gradient: string
}

export const locations: Location[] = [
  {
    id: 1,
    name: 'Riyadh — King Fahd Road',
    arabicName: 'الرياض — طريق الملك فهد',
    address: 'King Fahd Road, Al Olaya District, Riyadh',
    city: 'Riyadh',
    phone: '+966 11 234 5678',
    whatsapp: '+966501234567',
    hours: {
      weekday: '11:00 AM – 12:00 AM',
      weekend: '11:00 AM – 1:00 AM',
      friday:  '1:00 PM – 1:00 AM',
    },
    image: '/images/restaurant-interior.png',
    mapUrl: 'https://maps.google.com/?q=24.7136,46.6753',
    features: ['Dine-in', 'Takeaway', 'Delivery', 'Family Section', 'Valet Parking'],
    isNew: false,
    isFeatured: true,
    gradient: 'from-amber-900/40 to-yellow-900/20',
  },
  {
    id: 2,
    name: 'Jeddah — Tahlia Street',
    arabicName: 'جدة — شارع التحلية',
    address: 'Tahlia Street, Al Zahraa District, Jeddah',
    city: 'Jeddah',
    phone: '+966 12 345 6789',
    whatsapp: '+966512345678',
    hours: {
      weekday: '11:00 AM – 12:00 AM',
      weekend: '11:00 AM – 1:00 AM',
      friday:  '1:00 PM – 1:00 AM',
    },
    image: '/images/restaurant-interior.png',
    mapUrl: 'https://maps.google.com/?q=21.5433,39.1728',
    features: ['Dine-in', 'Drive-thru', 'VIP Lounges', 'Event Catering'],
    isNew: true,
    isFeatured: false,
    gradient: 'from-orange-900/40 to-red-900/20',
  },
  {
    id: 3,
    name: 'Dammam — Corniche',
    arabicName: 'الدمام — الكورنيش',
    address: 'Corniche Road, Al Shati District, Dammam',
    city: 'Dammam',
    phone: '+966 13 888 9999',
    whatsapp: '+966521234567',
    hours: {
      weekday: '11:00 AM – 12:00 AM',
      weekend: '11:00 AM – 1:00 AM',
      friday:  '1:00 PM – 1:00 AM',
    },
    image: '/images/restaurant-interior.png',
    mapUrl: 'https://maps.google.com/?q=26.4344,50.1035',
    features: ['Sea View', 'Family Section', 'Prayer Rooms', 'Kid\'s Play Area'],
    isNew: false,
    isFeatured: false,
    gradient: 'from-blue-900/40 to-cyan-900/20',
  },
]
