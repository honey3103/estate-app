export interface Property {
  id: number
  name: string
  location: string
  price: string
  image: string
  tag: string
  highlights: string[]
}

export interface Testimonial {
  id: number
  quote: string
  name: string
  title: string
  avatar: string
}

export interface Stat {
  id: number
  label: string
  value: number
  suffix: string
  description: string
}
