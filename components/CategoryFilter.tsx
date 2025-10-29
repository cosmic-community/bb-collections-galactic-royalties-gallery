'use client'

import { useState } from 'react'

export default function CategoryFilter() {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const categories = [
    { key: 'all', label: 'All Items' },
    { key: 'painting', label: 'Masterpiece Paintings' },
    { key: 'jewel', label: 'Precious Jewels' },
    { key: 'artifact', label: 'Historical Artifacts' },
    { key: 'timepiece', label: 'Luxury Timepieces' },
  ]

  return (
    <div className="mb-12">
      <div className="flex flex-wrap gap-3 justify-center">
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => setActiveCategory(category.key)}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              activeCategory === category.key
                ? 'bg-accent-gold text-primary'
                : 'bg-secondary text-gray-300 hover:bg-secondary-light'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>
    </div>
  )
}