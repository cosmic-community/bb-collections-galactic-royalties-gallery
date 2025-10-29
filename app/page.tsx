import { cosmic, hasStatus } from '@/lib/cosmic'
import { GalleryItem, Leader, CreativeVisionary, Review } from '@/types'
import Hero from '@/components/Hero'
import GalleryGrid from '@/components/GalleryGrid'
import LeadershipSection from '@/components/LeadershipSection'
import VisionarySection from '@/components/VisionarySection'
import ReviewsSection from '@/components/ReviewsSection'

async function getHomeData() {
  try {
    const [galleryRes, leadershipRes, visionaryRes, reviewsRes] = await Promise.all([
      cosmic.objects
        .find({ type: 'gallery-items' })
        .props(['id', 'title', 'slug', 'metadata'])
        .depth(1),
      cosmic.objects
        .find({ type: 'leadership' })
        .props(['id', 'title', 'slug', 'metadata'])
        .depth(1),
      cosmic.objects
        .find({ type: 'creative-visionaries' })
        .props(['id', 'title', 'slug', 'metadata'])
        .depth(1),
      cosmic.objects
        .find({ type: 'reviews' })
        .props(['id', 'title', 'slug', 'metadata'])
        .depth(1),
    ])

    // Sort gallery items manually
    const galleryItems = (galleryRes.objects as GalleryItem[]).sort((a, b) => {
      const dateA = new Date(a.created_at || '').getTime()
      const dateB = new Date(b.created_at || '').getTime()
      return dateB - dateA
    })

    // Sort leadership by display_order
    const leaders = (leadershipRes.objects as Leader[]).sort((a, b) => {
      const orderA = a.metadata?.display_order || 999
      const orderB = b.metadata?.display_order || 999
      return orderA - orderB
    })

    return {
      galleryItems: galleryItems.slice(0, 6), // Show first 6 on homepage
      leaders,
      visionaries: visionaryRes.objects as CreativeVisionary[],
      reviews: reviewsRes.objects as Review[],
    }
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return {
        galleryItems: [],
        leaders: [],
        visionaries: [],
        reviews: [],
      }
    }
    throw error
  }
}

export default async function HomePage() {
  const { galleryItems, leaders, visionaries, reviews } = await getHomeData()

  return (
    <>
      <Hero />
      
      <section className="py-20 px-4 bg-primary-light">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title text-center mb-16">Featured Collection</h2>
          <GalleryGrid items={galleryItems} showAll={false} />
        </div>
      </section>

      {leaders && leaders.length > 0 && (
        <LeadershipSection leaders={leaders} />
      )}

      {visionaries && visionaries.length > 0 && (
        <VisionarySection visionaries={visionaries} />
      )}

      {reviews && reviews.length > 0 && (
        <ReviewsSection reviews={reviews} />
      )}
    </>
  )
}