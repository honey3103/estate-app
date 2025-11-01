import { useState, useMemo } from 'react'
import type { Property } from '@/data/types'

export interface SearchFilters {
  city: string
  propertyType: string
  budget: string
}

export function usePropertySearch(properties: Property[]) {
  const [filters, setFilters] = useState<SearchFilters>({
    city: 'Mumbai',
    propertyType: 'Buy',
    budget: '',
  })

  const [isSearching, setIsSearching] = useState(false)

  const filteredProperties = useMemo(() => {
    if (!isSearching) return properties

    return properties.filter((property) => {
      // City filter
      const cityMatch = filters.city ? property.location.includes(filters.city) : true

      // Property type filter (basic matching for demo)
      const typeMatch = filters.propertyType
        ? property.tag.toLowerCase().includes(filters.propertyType.toLowerCase()) ||
          property.highlights.some((h) => h.toLowerCase().includes(filters.propertyType.toLowerCase()))
        : true

      // Budget filter (basic string matching for demo - in production would parse numbers)
      const budgetMatch = filters.budget
        ? property.price.toLowerCase().includes('cr') || property.price.toLowerCase().includes('lakh')
        : true

      return cityMatch && typeMatch && budgetMatch
    })
  }, [properties, filters, isSearching])

  const updateFilter = (key: keyof SearchFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleSearch = () => {
    setIsSearching(true)
  }

  const resetSearch = () => {
    setIsSearching(false)
    setFilters({
      city: 'Mumbai',
      propertyType: 'Buy',
      budget: '',
    })
  }

  return {
    filters,
    filteredProperties,
    isSearching,
    updateFilter,
    handleSearch,
    resetSearch,
  }
}
