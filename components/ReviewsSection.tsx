import { Review } from '@/types'

interface ReviewsSectionProps {
  reviews: Review[]
}

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
  if (!reviews || reviews.length === 0) {
    return null
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => {
      const filled = index < rating
      return (
        <svg
          key={index}
          className={`w-5 h-5 ${filled ? 'text-yellow-400' : 'text-gray-600'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"
            clipRule="evenodd"
          />
        </svg>
      )
    })
  }

  return (
    <section id="reviews" className="py-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title text-center mb-16">What Our Visitors Say</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => {
            const photoUrl = review.metadata.profile_photo?.imgix_url
            const rating = review.metadata.rating || 5

            return (
              <div key={review.id} className="card p-6">
                <div className="flex items-center mb-4">
                  {photoUrl && (
                    <img
                      src={`${photoUrl}?w=200&h=200&fit=crop&auto=format,compress`}
                      alt={review.metadata.reviewer_name}
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{review.metadata.reviewer_name}</h3>
                    {review.metadata.title_profession && (
                      <p className="text-sm text-gray-400">{review.metadata.title_profession}</p>
                    )}
                  </div>
                </div>

                <div className="flex mb-4">
                  {renderStars(rating)}
                </div>

                <p className="text-gray-300 leading-relaxed">{review.metadata.review_text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}