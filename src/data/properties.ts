import type { Property } from './types'

export const featuredProperties: Property[] = [
  {
    id: 1,
    name: 'BrickNest Residences',
    location: 'Worli Sea Face, Mumbai',
    price: '₹3.2 Cr onwards',
    image:
      'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80',
    tag: 'Luxury Apartment',
    highlights: ['Sea-facing decks', '3-5 BHK'],
  },
  {
    id: 2,
    name: 'Verdant Heights',
    location: 'Indiranagar, Bengaluru',
    price: '₹1.75 Cr onwards',
    image:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1200&q=80',
    tag: 'Smart Living',
    highlights: ['Wellness deck', 'EV ready parking'],
  },
  {
    id: 3,
    name: 'Heritage Enclave',
    location: 'Golf Course Road, Gurugram',
    price: '₹2.4 Cr onwards',
    image:
      'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80',
    tag: 'Premium Villas',
    highlights: ['Private courtyards', 'Club privileges'],
  },
]

export const cityOptions = ['Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad', 'Pune']
export const propertyTypes = ['Buy', 'Rent', 'Commercial', 'Luxury Villas']
