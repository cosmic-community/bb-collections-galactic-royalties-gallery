import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-dark">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451847251646-8a6c0dd1510c?w=1920&h=1080&fit=crop&auto=format')] opacity-20 bg-cover bg-center"></div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          <span className="text-gradient">BB Collections</span>
          <br />
          <span className="text-white">Galactic Royalties Gallery</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto animate-fade-in">
          Celebrating humanity's most invaluable treasures through exceptional craftsmanship, historical significance, and artistic excellence.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
          <Link href="/gallery" className="btn-primary">
            Explore Gallery
          </Link>
          <Link href="/#leadership" className="btn-outline">
            Meet Our Leadership
          </Link>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary to-transparent"></div>
    </section>
  )
}