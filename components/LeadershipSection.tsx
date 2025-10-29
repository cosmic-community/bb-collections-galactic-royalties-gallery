import { Leader } from '@/types'

interface LeadershipSectionProps {
  leaders: Leader[]
}

export default function LeadershipSection({ leaders }: LeadershipSectionProps) {
  if (!leaders || leaders.length === 0) {
    return null
  }

  return (
    <section id="leadership" className="py-20 px-4 bg-primary">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title text-center mb-16">Leadership</h2>
        
        {leaders.map((leader) => {
          const portraitUrl = leader.metadata.portrait?.imgix_url

          return (
            <div key={leader.id} className="bg-secondary rounded-2xl overflow-hidden shadow-2xl mb-12">
              <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
                {portraitUrl && (
                  <div className="relative aspect-square rounded-xl overflow-hidden">
                    <img
                      src={`${portraitUrl}?w=1000&h=1000&fit=crop&auto=format,compress`}
                      alt={leader.metadata.full_name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                <div className="flex flex-col justify-center space-y-6">
                  <div>
                    <h3 className="text-4xl font-bold mb-2">{leader.metadata.full_name}</h3>
                    {leader.metadata.title && (
                      <p className="text-xl text-accent-gold">{leader.metadata.title}</p>
                    )}
                  </div>
                  
                  {leader.metadata.bio && (
                    <div 
                      className="prose prose-invert prose-lg"
                      dangerouslySetInnerHTML={{ __html: leader.metadata.bio }}
                    />
                  )}
                  
                  {leader.metadata.signature_quote && (
                    <blockquote className="border-l-4 border-accent-gold pl-6 py-4 bg-primary/50 rounded-r-lg">
                      <p className="text-lg italic text-gray-300">"{leader.metadata.signature_quote}"</p>
                    </blockquote>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}