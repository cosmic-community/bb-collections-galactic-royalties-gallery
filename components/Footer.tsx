export default function Footer() {
  return (
    <footer className="bg-primary-dark border-t border-gray-800 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-gradient mb-4">BB Collections</h3>
            <p className="text-gray-400">
              Celebrating humanity's most invaluable treasures through exceptional craftsmanship and artistic excellence.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-accent-gold transition-colors">Home</a></li>
              <li><a href="/gallery" className="hover:text-accent-gold transition-colors">Gallery</a></li>
              <li><a href="/#leadership" className="hover:text-accent-gold transition-colors">Leadership</a></li>
              <li><a href="/#reviews" className="hover:text-accent-gold transition-colors">Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <p className="text-gray-400 mb-4">
              Powered by <a href="https://www.cosmicjs.com" target="_blank" rel="noopener noreferrer" className="text-accent-gold hover:text-accent-purple transition-colors">Cosmic</a>
            </p>
          </div>
        </div>

        <div className="text-center text-gray-500 text-sm border-t border-gray-800 pt-8">
          © {new Date().getFullYear()} BB Collections - Galactic Royalties Gallery. All rights reserved.
        </div>
      </div>
    </footer>
  )
}