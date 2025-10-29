'use client'

import { GalleryItem } from '@/types'
import Link from 'next/link'

interface GalleryGridProps {
  items: GalleryItem[]
  showAll: boolean
}

export default function GalleryGrid({ items, showAll }: GalleryGridProps) {
  if (!items || items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg">No gallery items available yet.</p>
      </div>
    )
  }

  const displayItems = showAll ? items : items.slice(0, 6)

  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayItems.map((item) => {
          const imageUrl = item.metadata.image?.imgix_url

          return (
            <Link key={item.id} href={`/gallery/${item.slug}`}>
              <div className="card group cursor-pointer">
                {imageUrl && (
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={`${imageUrl}?w=800&h=800&fit=crop&auto=format,compress`}
                      alt={item.metadata.item_name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                )}
                
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-accent-gold/20 text-accent-gold rounded-full text-xs font-semibold mb-3">
                    {item.metadata.category.value}
                  </span>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-accent-gold transition-colors">
                    {item.metadata.item_name}
                  </h3>
                  {item.metadata.estimated_value && (
                    <p className="text-accent-purple font-semibold">
                      {item.metadata.estimated_value}
                    </p>
                  )}
                  {item.metadata.creator_origin && (
                    <p className="text-sm text-gray-400 mt-2">
                      {item.metadata.creator_origin}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {!showAll && items.length > 6 && (
        <div className="text-center mt-12">
          <Link href="/gallery" className="btn-primary">
            View Complete Gallery
          </Link>
        </div>
      )}
    </>
  )
}