import { CreativeVisionary } from '@/types'

interface VisionarySectionProps {
  visionaries: CreativeVisionary[]
}

export default function VisionarySection({ visionaries }: VisionarySectionProps) {
  if (!visionaries || visionaries.length === 0) {
    return null
  }

  return (
    <section className="py-20 px-4 bg-primary-light">
      <div className="max-w-6xl mx-auto">
        {visionaries.map((visionary) => {
          const portraitUrl = visionary.metadata.portrait?.imgix_url
          const logoUrl = visionary.metadata.logo_emblem?.imgix_url

          return (
            <div key={visionary.id} className="mb-12">
              <div className="text-center mb-12">
                <h2 className="section-title mb-4">Creative Visionary</h2>
                {visionary.metadata.title_designation && (
                  <p className="text-2xl md:text-3xl font-bold text-accent-purple">
                    {visionary.metadata.title_designation}
                  </p>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                {portraitUrl && (
                  <div className="relative aspect-square rounded-xl overflow-hidden shadow-2xl">
                    <img
                      src={`${portraitUrl}?w=1000&h=1000&fit=crop&auto=format,compress`}
                      alt={visionary.metadata.full_name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-col justify-center space-y-6">
                  <h3 className="text-4xl font-bold">{visionary.metadata.full_name}</h3>
                  
                  {visionary.metadata.specializations && (
                    <div className="bg-secondary p-6 rounded-lg">
                      <h4 className="text-sm text-gray-400 mb-3">Specializations</h4>
                      <p className="text-lg whitespace-pre-line">{visionary.metadata.specializations}</p>
                    </div>
                  )}

                  {visionary.metadata.philosophy_quote && (
                    <blockquote className="border-l-4 border-accent-purple pl-6 py-4 bg-primary/50 rounded-r-lg">
                      <p className="text-lg italic text-gray-300">"{visionary.metadata.philosophy_quote}"</p>
                    </blockquote>
                  )}

                  {logoUrl && (
                    <div className="flex justify-center">
                      <img
                        src={`${logoUrl}?w=400&h=400&fit=crop&auto=format,compress`}
                        alt={`${visionary.metadata.full_name} Logo`}
                        className="w-32 h-32 object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>

              {visionary.metadata.achievements && (
                <div 
                  className="prose prose-invert prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: visionary.metadata.achievements }}
                />
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}