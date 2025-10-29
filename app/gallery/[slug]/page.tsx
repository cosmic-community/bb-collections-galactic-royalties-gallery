// app/gallery/[slug]/page.tsx
import { cosmic, hasStatus } from '@/lib/cosmic'
import { GalleryItem } from '@/types'
import Link from 'next/link'

async function getGalleryItem(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'gallery-items',
        slug,
      })
      .depth(1)

    return response.object as GalleryItem
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw error
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = await getGalleryItem(slug)
  
  if (!item) {
    return {
      title: 'Item Not Found - BB Collections',
    }
  }

  return {
    title: `${item.metadata.item_name} - BB Collections`,
    description: item.metadata.historical_significance || item.metadata.description,
  }
}

export default async function GalleryItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = await getGalleryItem(slug)

  if (!item) {
    return (
      <div className="min-h-screen pt-24 pb-20 px-4 bg-primary flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Item Not Found</h1>
          <p className="text-gray-400 mb-8">The requested gallery item could not be found.</p>
          <Link href="/gallery" className="btn-primary">
            Back to Gallery
          </Link>
        </div>
      </div>
    )
  }

  const imageUrl = item.metadata.image?.imgix_url

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 bg-primary">
      <div className="max-w-6xl mx-auto">
        <Link href="/gallery" className="text-accent-gold hover:text-accent-purple transition-colors mb-8 inline-block">
          ← Back to Gallery
        </Link>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {imageUrl && (
            <div className="relative aspect-square rounded-xl overflow-hidden bg-secondary">
              <img
                src={`${imageUrl}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={item.metadata.item_name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-6">
            <div>
              <span className="inline-block px-4 py-2 bg-accent-gold/20 text-accent-gold rounded-full text-sm font-semibold mb-4">
                {item.metadata.category.value}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{item.metadata.item_name}</h1>
            </div>

            {item.metadata.estimated_value && (
              <div className="bg-secondary p-6 rounded-lg">
                <h3 className="text-sm text-gray-400 mb-2">Estimated Value</h3>
                <p className="text-3xl font-bold text-gradient">{item.metadata.estimated_value}</p>
              </div>
            )}

            {item.metadata.creator_origin && (
              <div>
                <h3 className="text-sm text-gray-400 mb-2">Creator / Origin</h3>
                <p className="text-lg">{item.metadata.creator_origin}</p>
              </div>
            )}

            {item.metadata.year && (
              <div>
                <h3 className="text-sm text-gray-400 mb-2">Year</h3>
                <p className="text-lg">{item.metadata.year}</p>
              </div>
            )}
          </div>
        </div>

        {item.metadata.description && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Description</h2>
            <div 
              className="prose prose-invert prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: item.metadata.description }}
            />
          </div>
        )}

        {item.metadata.historical_significance && (
          <div className="bg-secondary p-8 rounded-xl">
            <h2 className="text-3xl font-bold mb-6">Historical Significance</h2>
            <p className="text-gray-300 text-lg leading-relaxed">{item.metadata.historical_significance}</p>
          </div>
        )}
      </div>
    </div>
  )
}