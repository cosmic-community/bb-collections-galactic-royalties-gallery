import { cosmic, hasStatus } from '@/lib/cosmic'
import { GalleryItem } from '@/types'
import GalleryGrid from '@/components/GalleryGrid'
import CategoryFilter from '@/components/CategoryFilter'

async function getGalleryItems() {
  try {
    const response = await cosmic.objects
      .find({ type: 'gallery-items' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)

    // Sort items manually
    const items = (response.objects as GalleryItem[]).sort((a, b) => {
      const dateA = new Date(a.created_at || '').getTime()
      const dateB = new Date(b.created_at || '').getTime()
      return dateB - dateA
    })

    return items
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw error
  }
}

export const metadata = {
  title: 'Gallery - BB Collections',
  description: 'Explore our complete collection of luxury collectibles, including masterpiece paintings, precious jewels, historical artifacts, and luxury timepieces.',
}

export default async function GalleryPage() {
  const items = await getGalleryItems()

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        <h1 className="section-title text-center mb-8">Complete Gallery</h1>
        <p className="text-gray-300 text-center text-lg mb-12 max-w-3xl mx-auto">
          Discover our curated collection of humanity's most invaluable treasures, each representing the pinnacle of craftsmanship and artistic excellence.
        </p>
        
        <CategoryFilter />
        
        <GalleryGrid items={items} showAll={true} />
      </div>
    </div>
  )
}